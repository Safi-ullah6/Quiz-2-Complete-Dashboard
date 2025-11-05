# 🔧 TIER 4 — Backend Setup (Express + JWT + MongoDB)

## 🎯 GOAL

Implement a production-ish backend that supports the frontend auth flow created in Tiers 1–3:

- `POST /api/register` — server-side validation, password hashing, save user.
- `POST /api/login` — credential check, JWT issuance, return `{ token, user }`.
- `GET /api/dashboard` — protected endpoint that returns user data; uses JWT verification.

Keep the backend minimal, secure, and fully compatible with the frontend:

- Routes and JSON shapes match what the frontend expects.
- Use environment variables for secrets and DB connection.
- Use good error handling and correct HTTP status codes.

---

## ⏱ ESTIMATE

**3–4 hours** (scaffold + local testing + minor fixes)

---

## STACK

- Node.js (ES Modules)
- Express
- MongoDB (Mongoose)
- bcrypt (password hashing)
- jsonwebtoken (JWT)
- dotenv, cors

This is the MERN-style auth backend (frontend already implemented in Tiers 1–3).

---

## PROJECT STRUCTURE (what Copilot should create)

```
/server
├── package.json
├── .env.example
├── README.md
├── index.js
├── config/
│    └── db.js
├── models/
│    └── User.js
├── routes/
│    ├── auth.js         # register, login
│    └── dashboard.js    # protected
├── middleware/
│    └── auth.js         # JWT verification
└── utils/
└── validators.js   # simple server-side validators
```

---

## EXACT TASKS (detailed)

1. **package.json**

   - `type: "module"`
   - scripts:

     - `"start": "node index.js"`
     - `"dev": "nodemon index.js"`

   - dependencies: `express`, `mongoose`, `cors`, `bcrypt`, `jsonwebtoken`, `dotenv`
   - devDependencies: `nodemon`

2. **.env.example**

   - `MONGODB_URI=your_mongodb_connection_string_here`
   - `JWT_SECRET=change_this_to_a_long_secret`
   - `PORT=4000`

   **Important:** If you have `.env.local` or `.env` in frontend, **rename** it to `env.txt` before pushing per assignment instructions.

3. **config/db.js**

   - Exports an async `connectDB()` that uses `mongoose.connect(process.env.MONGODB_URI)` and logs connection.

4. **models/User.js**

   - Fields: `name: String`, `email: String (unique, required)`, `password: String (hashed)`, `createdAt`.
   - Use simple Mongoose schema and model.

5. **utils/validators.js**

   - Export functions:
     - `isValidEmail(email)` (regex)
     - `isStrongPassword(password)` (>=6)
   - Keep simple and synchronous.

6. **routes/auth.js**

   - `POST /api/register`
     - Validate body: `{ name, email, password }`
     - If missing → 400.
     - Check duplicate email → 409.
     - Hash password with `bcrypt.hash(password, 10)`.
     - Save new user.
     - Return `201 { user: { id, name, email } }` (do NOT return password).
   - `POST /api/login`
     - Validate inputs.
     - Find user by email. If not found → 401 { error:"Incorrect email or password" }.
     - Compare password with `bcrypt.compare`.
     - If valid → `const token = jwt.sign({ id: user._id, email: user.email }, process.env.JWT_SECRET, { expiresIn: '7d' })`
     - Return `200 { token, user: { id, name, email } }`.

7. **middleware/auth.js**

   - Read `Authorization` header: `Bearer <token>`.
   - Verify with `jwt.verify(token, process.env.JWT_SECRET)`.
   - On success attach `req.user = { id, email }`.
   - On error return `401 { error: 'Not authorized' }`.

8. **routes/dashboard.js**

   - `GET /api/dashboard` (protected by `auth` middleware)
   - Fetch user data from DB using `req.user.id` and return user fields (excluding password).
   - Return `200 { user }`.

9. **index.js**

   - Load dotenv, connect DB, init express app with `express.json()`, `cors()`.
   - Mount routers: `/api` prefix, e.g., `app.use('/api', authRoutes); app.use('/api', dashboardRoutes)`.
   - Start server on `process.env.PORT || 4000`.

10. **README.md (server)**
    - Install: `cd server && npm install`
    - Copy `.env.example` → `.env` and fill real values (local or Atlas).
    - `npm run dev`
    - Provide sample `curl` commands for register/login/dashboard.

---

## SECURITY & PRODUCTION NOTES

- Never commit `.env` with real secrets. Use `.env.example`.
- Use strong `JWT_SECRET`. Rotate secrets in production.
- For production, set `JWT` expiry shorter and implement refresh tokens (out of scope).
- Use HTTPS in production.

---

## FRONTEND CONNECTIONS

- Frontend is expecting endpoints:
  - `POST /api/register` → body `{ name, email, password }`, returns 201 + user
  - `POST /api/login` → body `{ email, password }`, returns `{ token, user }`
  - `GET /api/dashboard` → Authorization header `Bearer <token>` → returns `{ user }`

If backend runs on port 4000 while dev frontend is on 5173, ensure CORS enabled and use `/api/...` proxied or use full base url `http://localhost:4000/api/...` in the frontend fetch calls.

---

## TESTING / VERIFICATION

- Register a test user → check MongoDB (document present).
- Login with same credentials → get token.
- Use curl to hit `/api/dashboard` with `Authorization: Bearer <token>` → get user data.
- Try invalid token or expired token → should return 401 and frontend should log out.

**curl examples**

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

---

## DEPLOY & NEXT STEPS

- After local verification, consider:

  - Deploying MongoDB Atlas and updating `MONGODB_URI`.
  - Deploy backend to Heroku/Render/Vercel (server) and update frontend base URLs.
  - Add rate-limiting and logging (production).

---

## ACCEPTANCE CRITERIA (for this assignment)

- Registration persists to DB.
- Login returns a token and user and frontend stores it in `localStorage`.
- Dashboard fetch uses Bearer token and returns user info.
- 401 responses trigger frontend auto-logout and redirect to `/login`.
- No secrets committed to VCS.
