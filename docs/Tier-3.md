# 🔐 **TIER 3 — Token-Based Authentication & Protected Routes**

## 🎯 **GOAL**

Implement **secure JWT-based authentication flow** on the frontend using tokens stored in `localStorage`.
Ensure routes, UI state, and user sessions remain consistent across reloads while following professional standards and the **existing Malefashion UI design system**.

---

## 🧭 **OBJECTIVES**

1. Add **Protected Route logic** via a reusable `PrivateRoute` component/HOC.
2. Implement **token management** (save / read / remove).
3. Integrate **secure API communication** using `Authorization: Bearer <token>`.
4. Handle **token expiry and logout** automatically (401 → clear token → redirect).
5. Maintain clean separation of concerns and keep **UI styling consistent** with Tier 1 + Tier 2.

---

## ⏱ **ESTIMATED TIME**

**2 – 3 hours total**
**Difficulty:** ★★★☆ (Medium)

---

## 🧩 **TASKS OVERVIEW**

### 1️⃣ Protected Routing (React Router)

- Create a new component `PrivateRoute.jsx` inside `/src/components/`.
- Logic:

  ```jsx
  const PrivateRoute = ({ children }) => {
    const token = localStorage.getItem("token");
    return token ? children : <Navigate to="/login" replace />;
  };
  ```

- Use this wrapper around `/dashboard` and any future protected routes.
- Maintain consistent naming and class conventions.

---

### 2️⃣ Token Lifecycle Management

- **On login success**

  - Save token: `localStorage.setItem('token', data.token)`.
  - Dispatch `authChange` (same pattern from Tier 2) so Navbar updates.
  - Navigate to `/dashboard`.

- **On logout**

  - Remove token via `localStorage.removeItem('token')`.
  - Dispatch `authChange` and navigate to `/login`.

- Ensure **Navbar** continues to listen for `authChange` + `storage`.

---

### 3️⃣ Dashboard Protected Fetch

- Update `/src/pages/Dashboard.jsx`:

  - On mount (`useEffect`), read token from `localStorage`.
  - Fetch protected endpoint:

    ```js
    const response = await fetch("/api/dashboard", {
      headers: { Authorization: `Bearer ${token}` },
    });
    ```

  - If response = 401:

    - Clear token.
    - Dispatch `authChange`.
    - Redirect to `/login`.

  - Display returned JSON (e.g. `username`, `email`) in styled card.

---

### 4️⃣ Error & Expiry Handling

- Centralize error logic:

  - In case of `fetch` 401/403 → auto logout.
  - Display inline error message or toast (matching existing design).

- Maintain user feedback consistency (reuse `.error-text` where appropriate).

---

### 5️⃣ Optional (UX Polish)

- Add "Welcome Back, <Name>" in Navbar once authenticated.
- Display a small spinner or skeleton in Dashboard while fetching.
- Keep consistent typography, colors, and spacing from existing `.container`, `.shop-btn`, and heading classes.

---

## ⚙️ **BEST PRACTICES TO FOLLOW**

✅ Use **separation of concerns**
→ Logic in components, styling in existing CSS files (no inline CSS).

✅ Follow **React patterns**

- Use `useEffect` for side-effects.
- Use `Navigate` (from `react-router-dom`) for redirection.
- Keep components clean and reusable.

✅ Use **secure token storage**

- Use only `localStorage` for simplicity (Tier 3 scope).
- Remove tokens immediately on 401 or manual logout.

✅ Maintain **consistent UI**

- Follow existing typography, button styles (`.shop-btn`), color palette, spacing, and responsive breakpoints.

✅ Use **clean code comments**

- Document each step with concise JSDoc-style comments.

---

## ✅ **DELIVERABLE CHECKLIST**

| #   | Deliverable                                        | Status |
| --- | -------------------------------------------------- | ------ |
| 1   | `PrivateRoute.jsx` created                         | ☐      |
| 2   | `/dashboard` route protected                       | ☐      |
| 3   | Token stored on login, removed on logout           | ☐      |
| 4   | Dashboard fetches data with `Authorization` header | ☐      |
| 5   | Handles 401 → auto-logout + redirect               | ☐      |
| 6   | Navbar updates on authChange                       | ☐      |
| 7   | UI matches existing design system                  | ☐      |
| 8   | Tier-3 completion report generated                 | ☐      |

---

## 📘 **NOTES**

- Backend endpoint `/api/dashboard` will be implemented in Tier-4 (Express + JWT verification).
- This Tier focuses solely on **frontend authentication state** and **secure routing**.
- Once this is completed and verified, you will have a **production-ready auth layer** integrated with your existing Malefashion frontend.
