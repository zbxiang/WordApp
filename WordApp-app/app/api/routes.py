from fastapi import APIRouter
from fastapi.responses import JSONResponse

from app.core.time import now_utc
from app.schemas.auth import CodeLoginRequest, PasswordLoginRequest, SendCodeRequest
from app.services.auth_service import login_with_code, login_with_password, ok, send_code

router = APIRouter()


@router.get("/")
def index() -> JSONResponse:
    return JSONResponse(
        ok(
            "Word App Auth API is running.",
            {
                "health": "/api/health",
                "password_login": "/api/auth/login/password",
                "send_code": "/api/auth/send-code",
                "code_login": "/api/auth/login/code",
                "demo_account": {
                    "account": "demo@wordapp.local",
                    "phone": "13800000000",
                    "password": "test123456",
                },
            },
        )
    )


@router.get("/api/health")
def healthcheck() -> JSONResponse:
    return JSONResponse(ok("ok", {"server_time": now_utc().isoformat()}))


@router.post("/api/auth/login/password")
def password_login(payload: PasswordLoginRequest) -> JSONResponse:
    return JSONResponse(login_with_password(account=payload.account, password=payload.password))


@router.post("/api/auth/send-code")
def send_code_endpoint(payload: SendCodeRequest) -> JSONResponse:
    return JSONResponse(send_code(phone=payload.phone))


@router.post("/api/auth/login/code")
def code_login(payload: CodeLoginRequest) -> JSONResponse:
    return JSONResponse(login_with_code(phone=payload.phone, code=payload.code))
