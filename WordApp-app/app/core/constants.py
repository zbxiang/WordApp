import re

PHONE_PATTERN = re.compile(r"^1\d{10}$")
EMAIL_PATTERN = re.compile(r"^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$")
PASSWORD_PATTERN = re.compile(r"^.{6,20}$")
CODE_PATTERN = re.compile(r"^\d{6}$")

CODE_TTL_SECONDS = 300
CODE_COOLDOWN_SECONDS = 60
TOKEN_TTL_SECONDS = 7 * 24 * 60 * 60
EXPOSE_DEBUG_CODE = True
