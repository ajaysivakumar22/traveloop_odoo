// src/middlewares/error.middleware.js
// Global error handler — must be the LAST middleware registered in app.js.
// Catches all errors forwarded via next(err) from controllers and asyncHandler.
// Returns consistent error shape matching the standard API response format.

import { env } from "../config/env.js";

/**
 * Express error-handling middleware (4 parameters).
 * @param {Error} err
 * @param {import('express').Request}  req
 * @param {import('express').Response} res
 * @param {Function} next - Required by Express, even if unused
 */
const errorMiddleware = (err, req, res, next) => { // eslint-disable-line no-unused-vars
  // Use err.status if the service layer set it, otherwise 500
  const statusCode = err.status || err.statusCode || 500;

  // In development, expose the full stack trace for debugging
  const isDev = env.NODE_ENV === "development";

  console.error(`[Error] ${req.method} ${req.path} → ${statusCode}: ${err.message}`);
  if (isDev && err.stack) console.error(err.stack);

  res.status(statusCode).json({
    success: false,
    data: null,
    message: err.message || "Internal server error",
    error: isDev ? err.stack : err.message || "Something went wrong",
  });
};

export default errorMiddleware;
