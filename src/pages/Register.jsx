import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirm: "",
  });
  const [err, setErr] = useState("");
  const [errors, setErrors] = useState({
    name: "",
    email: "",
    password: "",
    confirm: "",
  });
  const navigate = useNavigate();

  const onSubmit = async (e) => {
    e.preventDefault();
    const newErrors = { name: "", email: "", password: "", confirm: "" };
    if (!form.name.trim()) newErrors.name = "Name is required";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      newErrors.email = "Invalid email";
    if (form.password.length < 6)
      newErrors.password = "Password must be at least 6 characters";
    if (form.password !== form.confirm)
      newErrors.confirm = "Passwords do not match";
    setErrors(newErrors);
    if (Object.values(newErrors).some(Boolean)) return;
    setErr("");
    // POST to backend (server must exist). For now, navigate to login on success.
    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          password: form.password,
        }),
      });
      if (res.ok) {
        navigate("/login");
      } else {
        const data = await res.json();
        setErr(data.error || "Registration failed");
      }
    } catch {
      setErr("Failed to register (network)");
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
          Create Account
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
              Join Malefashion and enjoy exclusive member benefits.
            </p>
          </div>

          <div
            className="form-details"
            style={{ display: "flex", flexDirection: "column", gap: "1.2rem" }}
          >
            <div>
              <input
                placeholder="Name"
                value={form.name}
                onChange={(e) => {
                  setForm({ ...form, name: e.target.value });
                  setErrors({ ...errors, name: "" });
                }}
                style={{
                  width: "100%",
                  padding: "14px",
                  borderRadius: "8px",
                  border: "1px solid #ddd",
                  fontSize: "1rem",
                }}
              />
              {errors.name && (
                <p className="error-text"
                  style={{
                    color: "#dc3545",
                    fontSize: "0.875rem",
                    marginTop: 8,
                    marginLeft: 4,
                  }}
                >
                  {errors.name}
                </p>
              )}
            </div>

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
                <p className="error-text"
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
                <p className="error-text"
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

            <div>
              <input
                placeholder="Confirm Password"
                type="password"
                value={form.confirm}
                onChange={(e) => {
                  setForm({ ...form, confirm: e.target.value });
                  setErrors({ ...errors, confirm: "" });
                }}
                style={{
                  width: "100%",
                  padding: "14px",
                  borderRadius: "8px",
                  border: "1px solid #ddd",
                  fontSize: "1rem",
                }}
              />
              {errors.confirm && (
                <p className="error-text"
                  style={{
                    color: "#dc3545",
                    fontSize: "0.875rem",
                    marginTop: 8,
                    marginLeft: 4,
                  }}
                >
                  {errors.confirm}
                </p>
              )}
            </div>

            {err && (
              <p className="error-text"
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
              Create Account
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
          Already have an account?{" "}
          <a
            href="/login"
            style={{
              color: "#007bff",
              textDecoration: "none",
              fontWeight: 500,
            }}
          >
            Login here
          </a>
        </p>
      </div>
    </section>
  );
}
