import React from "react";
import { Navigate } from "react-router-dom";

/**
 * PrivateRoute component that protects routes requiring authentication.
 * Checks for JWT token in localStorage and redirects to /login if missing.
 *
 * @param {Object} props - Component props
 * @param {React.ReactNode} props.children - Child components to render if authenticated
 * @returns {React.ReactNode} Children if authenticated, Navigate to /login if not
 */
const PrivateRoute = ({ children }) => {
  const token = localStorage.getItem("token");

  // If no token found, redirect to login page
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  // If token exists, render the protected route
  return children;
};

export default PrivateRoute;
