// import React, { useState } from "react";
// import "./Navbar.css";

// const Navbar = () => {
//   const [isOpen, setIsOpen] = useState(false);

//   return (
//     <nav className="navbar">
//       <div className="navbar-container">
//         {/* Hamburger Button */}
//         <div
//           className={`hamburger-lines ${isOpen ? "open" : ""}`}
//           onClick={() => setIsOpen(!isOpen)}
//         >
//           <span className="line line1"></span>
//           <span className="line line2"></span>
//           <span className="line line3"></span>
//         </div>

//         {/* Menu Items */}
//         <ul className={`menu-items ${isOpen ? "active" : ""}`}>
//           <li><a href="#home">Home</a></li>
//           <li><a href="#sellers">Shop</a></li>
//           <li><a href="#news">Blog</a></li>
//           <li><a href="#contact">Contact</a></li>
//         </ul>

//         {/* Logo */}
//         <div className="logo">
//           <img
//             src="https://i.postimg.cc/TP6JjSTt/logo.webp"
//             alt="logo"
//           />
//         </div>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;

import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom"; // ✅ Import Link and useNavigate
import "./Navbar.css";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(true);
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [isAdmin, setIsAdmin] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const onStorage = () => setToken(localStorage.getItem("token"));
    const onAuthChange = () => setToken(localStorage.getItem("token"));
    window.addEventListener("storage", onStorage);
    window.addEventListener("authChange", onAuthChange);
    return () => {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("authChange", onAuthChange);
    };
  }, []);

  useEffect(() => {
    let mounted = true;
    const checkAdmin = async () => {
      const t = localStorage.getItem("token");
      if (!t) {
        if (mounted) setIsAdmin(false);
        return;
      }
      try {
        const res = await fetch("/api/dashboard", { headers: { Authorization: `Bearer ${t}` } });
        if (!res.ok) {
          if (res.status === 401 || res.status === 404) {
            localStorage.removeItem("token");
            try {
              window.dispatchEvent(new Event("authChange"));
            } catch { }
            if (mounted) setToken(null);
          }
          if (mounted) setIsAdmin(false);
          return;
        }
        const d = await res.json();
        if (mounted) setIsAdmin(Boolean(d.user && d.user.role === "admin"));
      } catch (err) {
        if (mounted) setIsAdmin(false);
      }
    };

    checkAdmin();
    return () => {
      mounted = false;
    };
  }, [token]);

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo */}
        <div className="logo">
          <Link to="/">
            <img src="https://i.postimg.cc/TP6JjSTt/logo.webp" alt="logo" />
          </Link>
        </div>

        {/* Hamburger Button */}
        <div
          className={`hamburger-lines ${isOpen ? "open" : ""}`}
          onClick={() => setIsOpen(!isOpen)}
        >
          <span className="line line1"></span>
          <span className="line line2"></span>
          <span className="line line3"></span>
        </div>

        {/* Menu Items */}
        <ul className={`menu-items ${isOpen ? "active" : ""}`}>
          <li>
            <Link to="/" onClick={() => setIsOpen(true)}>
              Home
            </Link>
          </li>
          <li>
            <Link to="/about" onClick={() => setIsOpen(true)}>
              About
            </Link>
          </li>
          <li>
            <Link to="/services" onClick={() => setIsOpen(true)}>
              Services
            </Link>
          </li>
          <li>
            <Link to="/news" onClick={() => setIsOpen(true)}>
              Blog
            </Link>
          </li>
          <li>
            <Link to="/contact" onClick={() => setIsOpen(true)}>
              Contact
            </Link>
          </li>
          {!token ? (
            <>
              <li>
                <Link to="/login" onClick={() => setIsOpen(true)}>
                  Login
                </Link>
              </li>
              <li>
                <Link to="/register" onClick={() => setIsOpen(true)}>
                  Register
                </Link>
              </li>
            </>
          ) : (
            <>
              {isAdmin && (
                <li>
                  <Link to="/admin/products" onClick={() => setIsOpen(true)}>
                    Manage Products
                  </Link>
                </li>
              )}
              <li>
                <Link to="/dashboard" onClick={() => setIsOpen(true)}>
                  Dashboard
                </Link>
              </li>
              <li>
                <button
                  onClick={() => {
                    localStorage.removeItem("token");
                    // notify other listeners (same tab components and other tabs)
                    try {
                      window.dispatchEvent(new Event("authChange"));
                    } catch {
                      // ignore
                    }
                    setToken(null);
                    setIsOpen(true);
                    navigate("/login");
                  }}
                  style={{
                    background: "transparent",
                    fontSize: "1rem",
                    border: "none",
                    color: "inherit",
                    cursor: "pointer",
                  }}
                >
                  Logout
                </button>
              </li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
