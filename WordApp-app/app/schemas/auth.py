from typing import Literal

from pydantic import BaseModel, Field, field_validator

from app.core.constants import CODE_PATTERN, EMAIL_PATTERN, PASSWORD_PATTERN, PHONE_PATTERN


class PasswordLoginRequest(BaseModel):
    account: str = Field(min_length=1, max_length=64)
    password: str = Field(min_length=6, max_length=20)

    @field_validator("account", "password")
    @classmethod
    def strip_value(cls, value: str) -> str:
        value = value.strip()
        if not value:
            raise ValueError("Field cannot be empty.")
        return value

    @field_validator("account")
    @classmethod
    def validate_account(cls, value: str) -> str:
        if not PHONE_PATTERN.fullmatch(value) and not EMAIL_PATTERN.fullmatch(value):
            raise ValueError("Account must be a phone number or email.")
        return value

    @field_validator("password")
    @classmethod
    def validate_password(cls, value: str) -> str:
        if not PASSWORD_PATTERN.fullmatch(value):
            raise ValueError("Password must be 6 to 20 characters.")
        return value


class SendCodeRequest(BaseModel):
    phone: str = Field(min_length=11, max_length=11)

    @field_validator("phone")
    @classmethod
    def validate_phone(cls, value: str) -> str:
        value = value.strip()
        if not PHONE_PATTERN.fullmatch(value):
            raise ValueError("Phone number must be 11 digits and start with 1.")
        return value


class CodeLoginRequest(SendCodeRequest):
    code: str = Field(min_length=6, max_length=6)

    @field_validator("code")
    @classmethod
    def validate_code(cls, value: str) -> str:
        value = value.strip()
        if not CODE_PATTERN.fullmatch(value):
            raise ValueError("Verification code must be 6 digits.")
        return value


class UserPayload(BaseModel):
    user_id: str
    nickname: str
    phone: str
    email: str | None
    created_at: str


class LoginPayload(BaseModel):
    access_token: str
    token_type: Literal["Bearer"] = "Bearer"
    expires_in: int
    login_type: Literal["password", "code"]
    is_new_user: bool
    user: UserPayload
