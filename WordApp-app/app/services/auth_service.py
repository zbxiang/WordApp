import secrets
from datetime import timedelta
from typing import Literal

from fastapi import status
from pydantic import BaseModel

from app.api.errors import ApiError
from app.core.constants import (
    CODE_COOLDOWN_SECONDS,
    CODE_TTL_SECONDS,
    EMAIL_PATTERN,
    EXPOSE_DEBUG_CODE,
    PHONE_PATTERN,
    TOKEN_TTL_SECONDS,
)
from app.core.security import hash_password
from app.core.time import now_utc
from app.models.records import SessionRecord, UserRecord, VerificationCodeRecord
from app.schemas.auth import LoginPayload, UserPayload
from app.services import store


def build_user_payload(user: UserRecord) -> UserPayload:
    return UserPayload(
        user_id=user.user_id,
        nickname=user.nickname,
        phone=user.phone,
        email=user.email,
        created_at=user.created_at.isoformat(),
    )


def ok(message: str, data: dict | BaseModel | None = None) -> dict:
    if isinstance(data, BaseModel):
        payload = data.model_dump()
    else:
        payload = data
    return {"code": 0, "message": message, "data": payload}


def build_demo_user() -> UserRecord:
    return UserRecord(
        user_id="user_0001",
        nickname="Demo User",
        phone="13800000000",
        email="demo@wordapp.local",
        password_hash=hash_password("test123456"),
        created_at=now_utc(),
    )


def register_user(user: UserRecord) -> UserRecord:
    store.users_by_id[user.user_id] = user
    store.users_by_phone[user.phone] = user
    if user.email:
        store.users_by_email[user.email.lower()] = user
    return user


def reset_demo_state() -> None:
    store.users_by_id.clear()
    store.users_by_phone.clear()
    store.users_by_email.clear()
    store.verification_codes.clear()
    store.sessions_by_token.clear()
    register_user(build_demo_user())


def generate_user_id() -> str:
    return f"user_{len(store.users_by_id) + 1:04d}"


def get_user_by_account(account: str) -> UserRecord | None:
    if PHONE_PATTERN.fullmatch(account):
        return store.users_by_phone.get(account)
    if EMAIL_PATTERN.fullmatch(account):
        return store.users_by_email.get(account.lower())
    return None


def create_trial_user(phone: str) -> UserRecord:
    user = UserRecord(
        user_id=generate_user_id(),
        nickname=f"User{phone[-4:]}",
        phone=phone,
        email=None,
        password_hash=None,
        created_at=now_utc(),
    )
    return register_user(user)


def create_session(user: UserRecord, login_type: Literal["password", "code"], is_new_user: bool) -> LoginPayload:
    token = secrets.token_urlsafe(32)
    expires_at = now_utc() + timedelta(seconds=TOKEN_TTL_SECONDS)
    store.sessions_by_token[token] = SessionRecord(
        token=token,
        user_id=user.user_id,
        login_type=login_type,
        expires_at=expires_at,
    )
    return LoginPayload(
        access_token=token,
        expires_in=TOKEN_TTL_SECONDS,
        login_type=login_type,
        is_new_user=is_new_user,
        user=build_user_payload(user),
    )


def login_with_password(account: str, password: str) -> dict:
    user = get_user_by_account(account)
    if not user or not user.password_hash:
        raise ApiError(status.HTTP_401_UNAUTHORIZED, "Invalid account or password.")
    if hash_password(password) != user.password_hash:
        raise ApiError(status.HTTP_401_UNAUTHORIZED, "Invalid account or password.")
    session = create_session(user, login_type="password", is_new_user=False)
    return ok("Login successful.", session)


def send_code(phone: str) -> dict:
    existing = store.verification_codes.get(phone)
    current_time = now_utc()
    if existing and existing.resend_available_at > current_time:
        retry_after = int((existing.resend_available_at - current_time).total_seconds())
        raise ApiError(
            status.HTTP_429_TOO_MANY_REQUESTS,
            f"Please retry after {max(retry_after, 1)} seconds.",
        )

    code = f"{secrets.randbelow(900000) + 100000:06d}"
    store.verification_codes[phone] = VerificationCodeRecord(
        code=code,
        expires_at=current_time + timedelta(seconds=CODE_TTL_SECONDS),
        resend_available_at=current_time + timedelta(seconds=CODE_COOLDOWN_SECONDS),
    )

    data = {"expires_in": CODE_TTL_SECONDS, "cooldown": CODE_COOLDOWN_SECONDS}
    if EXPOSE_DEBUG_CODE:
        data["debug_code"] = code
    return ok("Verification code sent.", data)


def login_with_code(phone: str, code: str) -> dict:
    record = store.verification_codes.get(phone)
    current_time = now_utc()

    if not record:
        raise ApiError(status.HTTP_400_BAD_REQUEST, "Please request a verification code first.")
    if record.expires_at <= current_time:
        store.verification_codes.pop(phone, None)
        raise ApiError(status.HTTP_400_BAD_REQUEST, "Verification code has expired.")
    if code != record.code:
        raise ApiError(status.HTTP_401_UNAUTHORIZED, "Invalid verification code.")

    store.verification_codes.pop(phone, None)
    user = store.users_by_phone.get(phone)
    is_new_user = user is None
    if is_new_user:
        user = create_trial_user(phone)

    session = create_session(user, login_type="code", is_new_user=is_new_user)
    return ok("Login successful.", session)
