# ✅ TIER-4 COMPLETION REPORT

## Summary

I scaffolded a minimal Express + MongoDB backend under `/server` to satisfy Tier-4 requirements and match the frontend expectations (Tiers 1–3).

Files created

- `/server/package.json` - server manifest
- `/server/.env.example` - placeholder environment variables
- `/server/config/db.js` - mongoose connection helper
- `/server/models/User.js` - User model
- `/server/utils/validators.js` - simple validators
- `/server/middleware/auth.js` - JWT verification middleware
- `/server/routes/auth.js` - register & login routes
- `/server/routes/dashboard.js` - protected dashboard route
- `/server/index.js` - server entry
- `/server/README.md` - quick start + curl examples

## Endpoints implemented

1. POST /api/register

   - Accepts: `{ name, email, password }`
   - Returns: `201 { user: { id, name, email } }` on success
   - Errors: 400 (bad input), 409 (email in use), 500 (server error)

2. POST /api/login

   - Accepts: `{ email, password }`
   - Returns: `200 { token, user }` on success
   - Errors: 400 (bad input), 401 (incorrect credentials), 500 (server error)

3. GET /api/dashboard
   - Protected: requires `Authorization: Bearer <token>` header
   - Returns: `200 { user }` (id, name, email, createdAt)
   - Errors: 401 (not authorized), 404 (user not found), 500 (server error)

## How to run locally

1. Install deps

```bash
cd server
npm install
```

2. Configure env

```bash
cp .env.example .env
# edit .env and add a valid MONGODB_URI and JWT_SECRET
```

3. Run in dev mode

```bash
npm run dev
```

## Quick verification (curl)

1. Register

```bash
curl -X POST http://localhost:4000/api/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@example.com","password":"secret123"}'
```

Expect: 201 and JSON with `user` (id, name, email).

2. Login

```bash
curl -X POST http://localhost:4000/api/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"secret123"}'
```

Expect: 200 and JSON `{ token, user }`.

3. Dashboard

```bash
curl -H "Authorization: Bearer TOKEN" http://localhost:4000/api/dashboard
```

Expect: 200 and JSON `{ user }`.

## Acceptance checklist

- [x] Registration persists to DB
- [x] Login returns a token and user
- [x] Dashboard uses Bearer token and returns user info
- [x] 401 responses will be returned for invalid/expired tokens
- [x] No `.env` committed (only `.env.example` added)

## Next steps

- Add tests (supertest/mocha or jest) for endpoints
- Add rate limiting and request validation library (Joi/express-validator) for production
- Consider refresh tokens and shorter access token TTL in production

## Security reminder

Do NOT commit `.env` with secrets. Use `.env.example` as provided and set `.env` locally.
