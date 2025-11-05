# 🧭 TIER 1 — UI + Routing Setup (Fast Wins, 100% Frontend)

## 🎯 GOAL

Create all missing pages and connect navigation routes in the existing project while ensuring:

- The new pages perfectly match the **current website’s design system**, **color palette**, and **layout**.
- Responsive design remains consistent with all other existing pages (use existing global CSS classes, theme variables, and container widths).
- Navbar and Footer maintain structural alignment and spacing.

---

## 🔹 ESTIMATED TIME

30–45 minutes total  
**Difficulty:** ★☆☆☆ (Easy)

---

## 📋 TASKS OVERVIEW

1. **Add Missing Pages** under `/src/pages/`:

   - `/Login.jsx`
   - `/Register.jsx`
   - `/Dashboard.jsx`
   - `/About.jsx`
   - `/Services.jsx`

2. **Update Routing (in `App.jsx` or `App.js`):**

   - Import all new pages.
   - Add `<Route>` entries for each page.
   - Ensure default route `/` loads the Home page.

3. **Update Navbar (`Navbar.jsx`):**

   - Add links for → Home / About / Services / Contact / Login / Register / Dashboard.
   - Add conditional “Logout” link if token exists in `localStorage`.

4. **Update Footer (`Footer.jsx`):**
   - Add quick links for About, Services, and Contact.
   - Keep consistent typography and background color.

---

## 🧩 STRUCTURAL DESIGN RULES

When creating new pages:

- Use the same **wrapper containers**, **padding**, **font sizes**, and **color variables** as used in the Home/Landing page.
- Keep titles styled using existing heading classes.
- Maintain spacing balance between Navbar and Footer.
- Each new page should have a **section wrapper** with a page title and placeholder content block (you can use the existing CSS classes for sections).

---

## 🤖 COPILOT PROMPT (PASTE IN COPILOT CHAT)

```

You are assisting in a Next.js/React project that already has a defined color palette, CSS, and layout system.

Your goal is to implement **Tier 1: UI + Routing Setup**.

Follow these exact instructions step-by-step:

1. **Scan the existing project** to understand the design system, layout, and CSS structure (including containers, color variables, and typography).
2. **Create the following new pages under `/src/pages/`** if they don’t exist: Login.jsx, Register.jsx, Dashboard.jsx, About.jsx, and Services.jsx.

   * Each page should use the same layout pattern as the Home page.
   * Add a centered page title using the same text styles used for headings in the landing page.
   * Use consistent section spacing and responsive behavior.
3. **Update `App.jsx`:**

   * Import all newly created pages.
   * Add `<Route>` definitions for `/login`, `/register`, `/dashboard`, `/about`, `/services`.
   * Ensure `/` route loads the Home page.
4. **Modify `Navbar.jsx`:**

   * Add links to all new pages using consistent nav-item styling.
   * Implement a conditional “Logout” link if `localStorage.getItem('token')` exists.
   * Keep alignment and color consistent with existing navbar style.
5. **Modify `Footer.jsx`:**

   * Add quick links for About, Services, and Contact pages.
   * Keep consistent background and typography.

When adding or editing components:

* DO NOT change global styles or break design consistency.
* Use existing layout wrappers, spacing utilities, and color variables.
* Ensure all new pages are responsive and visually coherent with the rest of the website.

After completing all changes, list a short summary of:
✅ Created files
✅ Updated files
✅ Routes added
✅ Design checks passed

```

---

## ✅ DELIVERABLE CHECKLIST

- [ ] Created all 5 new pages under `/src/pages/`.
- [ ] Updated routing in `App.jsx` with correct imports.
- [ ] Navbar updated with new links and conditional logout.
- [ ] Footer updated with quick links.
- [ ] Design and spacing consistent across all pages.
- [ ] Responsive layout verified on desktop and mobile.
- [ ] Default route `/` loads the Home page successfully.
- [x] Created all 5 new pages under `/src/pages/`.
- [x] Updated routing in `App.jsx` with correct imports.
- [x] Navbar updated with new links and conditional logout.
- [x] Footer updated with quick links.
- [ ] Design and spacing consistent across all pages.
- [ ] Responsive layout verified on desktop and mobile.
- [x] Default route `/` loads the Home page successfully.
