import React, { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";

/**
 * AdminRoute protects routes that require an admin role.
 * It checks for a token in localStorage and validates the user's role by calling /api/dashboard.
 * If the token is missing, redirects to /login. If user is not admin, redirects to /dashboard.
 */
const AdminRoute = ({ children }) => {
  const [status, setStatus] = useState({ loading: true, ok: false });

  useEffect(() => {
    let mounted = true;
    const token = localStorage.getItem("token");
    if (!token) {
      if (mounted) setStatus({ loading: false, ok: false });
      return;
    }

    const check = async () => {
      try {
        const res = await fetch("/api/dashboard", { headers: { Authorization: `Bearer ${token}` } });
        if (!res.ok) {
          if (res.status === 401 || res.status === 404) {
            localStorage.removeItem("token");
            try {
              window.dispatchEvent(new Event("authChange"));
            } catch { }
          }
          if (mounted) setStatus({ loading: false, ok: false });
          return;
        }
        const d = await res.json();
        if (mounted) setStatus({ loading: false, ok: Boolean(d.user && d.user.role === "admin") });
      } catch (err) {
        if (mounted) setStatus({ loading: false, ok: false });
      }
    };

    check();
    return () => {
      mounted = false;
    };
  }, []);

  if (status.loading) return null; // or a spinner

  const token = localStorage.getItem("token");
  if (!token) return <Navigate to="/login" replace />;
  if (!status.ok) return <Navigate to="/dashboard" replace />;
  return children;
};

export default AdminRoute;
