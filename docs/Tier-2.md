# 🔐 TIER 2 — Client-Side Validation & UI Forms

## 🎯 GOAL

Implement **fully interactive and validated forms** for Login and Registration while maintaining the existing **Malefashion website design system**, responsiveness, and color palette.

These forms should:
- Be **fully controlled React components**.
- Validate inputs both on change and before submission.
- Show **inline error messages** using consistent typography and spacing.
- Redirect or store tokens correctly to maintain user session flow.

---

## 🔹 ESTIMATED TIME
**1–2 hours total**  
**Difficulty:** ★★☆☆ (Easy–Medium)

---

## 📋 TASKS OVERVIEW

### 🧾 `Register.jsx`
1. Convert to a **controlled form** using `useState`.
2. Include fields: **name**, **email**, **password**, **confirm password**.
3. Add **client-side validation**:
   - Email must match regex: `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`
   - Password ≥ 6 characters.
   - Confirm password must match password.
4. On successful validation:
   - Submit data via `fetch('/api/register', { method: 'POST', ... })`.
   - On success → redirect user to `/login`.

---

### 🔐 `Login.jsx`
1. Convert to controlled form with fields: **email**, **password**.
2. Validate:
   - Email and password fields must not be empty.
3. On submit:
   - Send credentials via `fetch('/api/login', { method: 'POST', ... })`.
   - On success → store returned token in `localStorage` and navigate to `/dashboard`.
   - Show inline error if login fails (`Invalid email or password`).

---

### 🧭 `Dashboard.jsx`
1. On mount (`useEffect`), check:
   - If `localStorage.getItem('token')` is missing → redirect to `/login`.
   - Otherwise → continue loading the dashboard.
2. Display placeholder user info or data fetched from `/api/dashboard` (optional mock).

---

### 🧼 Logout Function (Global or Navbar)
1. Create a **Logout handler**:
   - Remove token: `localStorage.removeItem('token')`.
   - Redirect to `/login`.
2. Ensure Navbar updates its state to reflect logout immediately.

---

## 🧩 DESIGN & IMPLEMENTATION RULES

To ensure full **UI consistency** with the current project:

- Reuse existing CSS classes (`container`, `shop-btn`, heading styles).
- Error messages must use a **small red font** (e.g., `.error-text { color: red; font-size: 0.9rem; margin-top: 4px; }`).
- Keep form layouts centered, max width ~400–500px.
- Use `<form>` and `<input>` elements styled using existing form field CSS.
- Buttons should use `.shop-btn` — same as in Hero and Contact forms.
- Do **not** modify global CSS or layout structure.
- Maintain mobile responsiveness (stacked form fields on narrow screens).

---

## 🤖 COPILOT PROMPT (FOR VISUAL STUDIO / GITHUB COPILOT CHAT)

```

You are assisting in a React project with a defined color palette, layout system, and responsive CSS.

Your goal is to implement **Tier 2: Client-Side Validation & UI Forms** according to the project's design.

Follow these steps carefully:

1. Open `/src/pages/Register.jsx`:

   * Convert it into a controlled form with `useState`.
   * Fields: name, email, password, confirm password.
   * Validate all fields before submission:

     * Email regex check.
     * Password ≥ 6 characters.
     * Confirm password matches password.
   * Show inline errors in red under each invalid field.
   * On successful validation:

     * Submit data with `fetch('/api/register', {...})`.
     * On success, navigate to `/login`.

2. Open `/src/pages/Login.jsx`:

   * Controlled form for email + password using `useState`.
   * Validate non-empty inputs.
   * Show inline error messages for empty fields.
   * On success:

     * Save token to `localStorage.setItem('token', data.token)`.
     * Redirect to `/dashboard`.

3. Update `/src/pages/Dashboard.jsx`:

   * Add `useEffect` that checks for a token.
   * If no token → navigate('/login').
   * Display welcome message and dummy user info (mock data for now).

4. Update `Navbar.jsx`:

   * Ensure Logout link clears `localStorage` and redirects to `/login`.
   * Navbar should re-render (use token state or `useEffect` watching `storage`).

Throughout:

* Use existing `.container`, `.shop-btn`, and input styles.
* Use inline `<p className="error-text">` for validation messages.
* Do NOT add new CSS files or change global styles.

After implementing, summarize:
✅ Which components were updated
✅ Validation rules applied
✅ Navigation flow (Register → Login → Dashboard)
✅ Visual and responsive verification results

```

---

## ✅ DELIVERABLE CHECKLIST

| # | Deliverable | Status |
|---|--------------|--------|
| 1 | Register.jsx uses controlled form | ☐ |
| 2 | Register form validates all inputs (email, password, confirm) | ☐ |
| 3 | Login.jsx uses controlled form | ☐ |
| 4 | Login form validates non-empty fields | ☐ |
| 5 | Successful registration redirects to `/login` | ☐ |
| 6 | Successful login saves token and navigates `/dashboard` | ☐ |
| 7 | Dashboard redirects unauthenticated users | ☐ |
| 8 | Logout clears token and redirects to `/login` | ☐ |
| 9 | All forms match existing design and responsive layout | ☐ |
| 10 | Inline error messages styled correctly | ☐ |

---

## 📘 NOTES

- This Tier completes the **frontend login/register logic and validation**.
- Tier-3 will later focus on **backend API integration**, password hashing, JWT, and data persistence.
