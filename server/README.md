# Malefashion Server (Tier-4)

Minimal Express + MongoDB backend for Malefashion authentication (Tier-4).

Quick start

1. Install dependencies

```bash
cd server
npm install
```

2. Copy `.env.example` to `.env` and fill values (do not commit `.env`)

```bash
cp .env.example .env
# edit .env and add MONGODB_URI and JWT_SECRET
```

3. Run in dev mode

```bash
npm run dev
```

API endpoints

- POST /api/register

  - Body: { name, email, password }
  - Returns: 201 { user: { id, name, email } }

- POST /api/login

  - Body: { email, password }
  - Returns: 200 { token, user }

- GET /api/dashboard
  - Protected: Authorization: Bearer <token>
  - Returns: 200 { user }

Curl examples

```bash
# Register
curl -X POST http://localhost:4000/api/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@example.com","password":"secret123"}'

# Login
curl -X POST http://localhost:4000/api/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"secret123"}'

# Dashboard (replace TOKEN)
curl -H "Authorization: Bearer TOKEN" http://localhost:4000/api/dashboard
```

Notes

- Do not commit `.env` with real secrets. Use `.env.example` as the template.
- For production, consider rotating secrets and using refresh tokens.
