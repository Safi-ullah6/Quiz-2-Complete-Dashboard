import jwt from "jsonwebtoken";

/**
 * Express middleware to verify JWT from Authorization header.
 */
export default function auth(req, res, next) {
  try {
    const authHeader = req.headers.authorization || "";
    if (!authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ error: "Not authorized" });
    }

    const token = authHeader.split(" ")[1];
    if (!token) return res.status(401).json({ error: "Not authorized" });

    let payload;
    try {
      payload = jwt.verify(token, process.env.JWT_SECRET);
    } catch (err) {
      return res.status(401).json({ error: "Not authorized" });
    }

    // Attach minimal user info to request
    req.user = { id: payload.id, email: payload.email };
    return next();
  } catch (err) {
    console.error("Auth middleware error:", err);
    return res.status(500).json({ error: "Server error" });
  }
}
