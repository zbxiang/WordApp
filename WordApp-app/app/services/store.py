from app.models.records import SessionRecord, UserRecord, VerificationCodeRecord

users_by_id: dict[str, UserRecord] = {}
users_by_phone: dict[str, UserRecord] = {}
users_by_email: dict[str, UserRecord] = {}
verification_codes: dict[str, VerificationCodeRecord] = {}
sessions_by_token: dict[str, SessionRecord] = {}
