import hashlib


def hash_password(value: str) -> str:
    return hashlib.sha256(value.encode("utf-8")).hexdigest()
