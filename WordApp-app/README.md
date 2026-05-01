# Word App Auth API

Minimal Python auth service for the login pages in `D:\Works\word-app`.

## Run

```bash
python -m uvicorn main:app --host 0.0.0.0 --port 8000 --reload
```

## Endpoints

- `GET /api/health`
- `POST /api/auth/login/password`
- `POST /api/auth/send-code`
- `POST /api/auth/login/code`

## Demo account

- Account: `demo@wordapp.local`
- Phone: `13800000000`
- Password: `test123456`

## Notes

- The service uses in-memory data only.
- `POST /api/auth/send-code` returns `debug_code` for local development.
- Code login auto-creates a trial user when the phone number does not exist yet.
