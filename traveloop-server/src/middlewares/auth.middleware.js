// src/middlewares/auth.middleware.js
// JWT verification middleware — protects private routes.
// Reads the Bearer token from Authorization header, verifies it,
// and attaches the decoded payload to req.user for downstream handlers.

import { verifyAccessToken } from "../utils/jwt.js";

/**
 * Protect a route — user must supply a valid access token.
 * Usage: router.get('/trips', protect, tripController.listTrips)
 */
const protect = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({
      success: false,
      data: null,
      message: "Authentication required",
      error: "No token provided",
    });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = verifyAccessToken(token);
    req.user = decoded; // { id, email, name }
    next();
  } catch (err) {
    const message =
      err.name === "TokenExpiredError"
        ? "Token expired — please refresh"
        : "Invalid token";

    return res.status(401).json({
      success: false,
      data: null,
      message,
      error: err.message,
    });
  }
};

export default protect;
