import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [err, setErr] = useState("");
  const [errors, setErrors] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const onSubmit = async (e) => {
    e.preventDefault();
    const newErrors = { email: "", password: "" };
    if (!form.email.trim()) newErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      newErrors.email = "Invalid email";
    if (!form.password) newErrors.password = "Password is required";
    setErrors(newErrors);
    if (Object.values(newErrors).some(Boolean)) return;
    setErr("");

    try {
      const res = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (res.ok) {
        localStorage.setItem("token", data.token);
        // notify navbar to update in same tab
        window.dispatchEvent(new Event("authChange"));
        navigate("/dashboard");
      } else {
        setErr(data.error || "Login failed");
      }
    } catch {
      setErr("Network error");
    }
  };

  return (
    <section className="container" style={{ padding: "60px 16px" }}>
      <div style={{ maxWidth: 480, margin: "0 auto" }}>
        <h1
          style={{
            textAlign: "center",
            marginBottom: 40,
            fontSize: "2.4rem",
            color: "#222",
          }}
        >
          Login
        </h1>

        <form
          onSubmit={onSubmit}
          style={{
            backgroundColor: "#fff",
            padding: 30,
            borderRadius: 12,
            boxShadow: "0 4px 15px rgba(0,0,0,0.08)",
          }}
        >
          <div style={{ marginBottom: 30 }}>
            <p
              style={{
                textAlign: "center",
                color: "#666",
                lineHeight: 1.6,
                margin: "0 auto 20px",
              }}
            >
              Welcome back! Please enter your credentials to access your
              account.
            </p>
          </div>

          <div
            className="form-details"
            style={{ display: "flex", flexDirection: "column", gap: "1.2rem" }}
          >
            <div>
              <input
                placeholder="Email"
                value={form.email}
                onChange={(e) => {
                  setForm({ ...form, email: e.target.value });
                  setErrors({ ...errors, email: "" });
                }}
                style={{
                  width: "100%",
                  padding: "14px",
                  borderRadius: "8px",
                  border: "1px solid #ddd",
                  fontSize: "1rem",
                }}
              />
              {errors.email && (
                <p
                  className="error-text"
                  style={{
                    color: "#dc3545",
                    fontSize: "0.875rem",
                    marginTop: 8,
                    marginLeft: 4,
                  }}
                >
                  {errors.email}
                </p>
              )}
            </div>

            <div>
              <input
                placeholder="Password"
                type="password"
                value={form.password}
                onChange={(e) => {
                  setForm({ ...form, password: e.target.value });
                  setErrors({ ...errors, password: "" });
                }}
                style={{
                  width: "100%",
                  padding: "14px",
                  borderRadius: "8px",
                  border: "1px solid #ddd",
                  fontSize: "1rem",
                }}
              />
              {errors.password && (
                <p
                  className="error-text"
                  style={{
                    color: "#dc3545",
                    fontSize: "0.875rem",
                    marginTop: 8,
                    marginLeft: 4,
                  }}
                >
                  {errors.password}
                </p>
              )}
            </div>

            {err && (
              <p
                className="error-text"
                style={{
                  color: "#dc3545",
                  textAlign: "center",
                  margin: "4px 0",
                }}
              >
                {err}
              </p>
            )}

            <button
              type="submit"
              className="shop-btn"
              style={{
                width: "100%",
                padding: "14px",
                fontSize: "1rem",
                marginTop: "8px",
              }}
            >
              Login
            </button>
          </div>
        </form>

        <p
          style={{
            textAlign: "center",
            marginTop: 20,
            color: "#666",
          }}
        >
          Don't have an account?{" "}
          <a
            href="/register"
            style={{
              color: "#007bff",
              textDecoration: "none",
              fontWeight: 500,
            }}
          >
            Register here
          </a>
        </p>
      </div>
    </section>
  );
}
