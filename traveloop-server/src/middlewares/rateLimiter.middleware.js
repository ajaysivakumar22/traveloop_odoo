// src/middlewares/rateLimiter.middleware.js
// Rate limiting using express-rate-limit.
// Two limiters:
//   globalLimiter — applied to all routes (100 req/15 min)
//   authLimiter   — tighter limit on auth endpoints (10 req/15 min)

import rateLimit from "express-rate-limit";

/**
 * Global rate limiter — prevents abuse across all endpoints.
 */
export const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100,
  standardHeaders: true,     // Return rate limit info in RateLimit-* headers
  legacyHeaders: false,
  message: {
    success: false,
    data: null,
    message: "Too many requests, please try again later",
    error: "Rate limit exceeded",
  },
});

/**
 * Stricter limiter for auth routes — prevents brute-force login attacks.
 * Apply in auth.routes.js: router.post('/login', authLimiter, controller)
 */
export const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    data: null,
    message: "Too many authentication attempts, please wait 15 minutes",
    error: "Auth rate limit exceeded",
  },
});
