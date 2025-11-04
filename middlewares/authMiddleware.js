import jwt from "jsonwebtoken";

const JWT_SECRET = "@jdjjsdfsahjs"; // 🔑 apna secret key same rakho

export const verifyToken = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res
      .status(401)
      .json({ status: false, message: "Access denied! No token provided." });
  }

  // 🧠 Handle both: "Bearer token" or direct token
  const token = authHeader.startsWith("Bearer ")
    ? authHeader.split(" ")[1]
    : authHeader;

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;

    // ✅ Restrict access to admin only
    if (decoded.email !== "admin@gmail.com") {
      return res.status(403).json({
        status: false,
        message: "You are not authorized! Admin access only.",
      });
    }

    next();
  } catch (err) {
    console.error("JWT verification failed:", err.message);
    res.status(403).json({ status: false, message: "Invalid or expired token." });
  }
};
