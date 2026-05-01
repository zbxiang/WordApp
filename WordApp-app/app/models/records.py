from dataclasses import dataclass
from datetime import datetime


@dataclass(slots=True)
class UserRecord:
    user_id: str
    nickname: str
    phone: str
    email: str | None
    password_hash: str | None
    created_at: datetime


@dataclass(slots=True)
class VerificationCodeRecord:
    code: str
    expires_at: datetime
    resend_available_at: datetime


@dataclass(slots=True)
class SessionRecord:
    token: str
    user_id: str
    login_type: str
    expires_at: datetime
