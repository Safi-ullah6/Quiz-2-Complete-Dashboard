import User from "../models/User.js";

/**
 * Middleware factory to require a specific role (e.g., 'admin').
 * Assumes auth middleware has already attached `req.user` with an `id`.
 */
export default function requireRole(role) {
  return async function (req, res, next) {
    try {
      if (!req.user || !req.user.id) {
        return res.status(401).json({ error: "Not authorized" });
      }

      const user = await User.findById(req.user.id).select("role").exec();
      if (!user) return res.status(401).json({ error: "Not authorized" });

      if (user.role !== role) {
        return res.status(403).json({ error: "Access denied. Admin only." });
      }

      return next();
    } catch (err) {
      console.error("requireRole error:", err);
      return res.status(500).json({ error: "Server error" });
    }
  };
}

export const requireAdmin = requireRole("admin");
