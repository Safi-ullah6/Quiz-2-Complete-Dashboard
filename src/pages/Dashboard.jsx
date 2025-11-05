import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

/**
 * Protected Dashboard component that displays user data and admin actions.
 * Requires valid JWT token in localStorage.
 * Handles 401 responses by clearing token and redirecting to login.
 */
export default function Dashboard() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return navigate("/login");

    const fetchDashboard = async () => {
      try {
        setLoading(true);
        setError("");

        const res = await fetch("/api/dashboard", {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        });

        if (res.status === 401 || res.status === 403) {
          localStorage.removeItem("token");
          // Notify other components/tabs about logout
          try {
            window.dispatchEvent(new Event("authChange"));
          } catch {
            // ignore
          }
          navigate("/login");
          return;
        }

        if (!res.ok) {
          throw new Error("Failed to fetch dashboard data");
        }

        const d = await res.json();
        setData(d.user);
      } catch (err) {
        setError(err.message || "An error occurred while loading dashboard");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, [navigate]);

  return (
    <section className="container" style={{ padding: "60px 16px" }}>
      <h1 style={{ textAlign: "center", marginBottom: 24 }}>Dashboard</h1>
      <div style={{ maxWidth: 820, margin: "0 auto" }}>
        <div
          style={{
            display: "flex",
            gap: 10,
            flexWrap: "wrap",
            marginBottom: 18,
          }}
        >
          <button className="shop-btn">View All Products</button>
          <button className="shop-btn">Add Product</button>
          <button className="shop-btn">View Sales Today</button>
        </div>

        {error && (
          <p
            className="error-text"
            style={{ textAlign: "center", marginBottom: 16 }}
          >
            {error}
          </p>
        )}

        {loading ? (
          <div style={{ textAlign: "center", padding: "20px" }}>
            <p>Loading dashboard data...</p>
          </div>
        ) : data ? (
          <div
            style={{
              backgroundColor: "#fff",
              padding: "24px",
              borderRadius: "12px",
              boxShadow: "0 4px 15px rgba(0,0,0,0.08)",
            }}
          >
            <h3 style={{ marginBottom: "16px", color: "#222" }}>
              Welcome, {data.name || "User"}
            </h3>

            <div style={{ color: "#666" }}>
              <p>
                <strong>Email:</strong> {data.email}
              </p>
              {data.role && (
                <p>
                  <strong>Role:</strong> {data.role}
                </p>
              )}
              {data.lastLogin && (
                <p>
                  <strong>Last Login:</strong>{" "}
                  {new Date(data.lastLogin).toLocaleString()}
                </p>
              )}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
