// src/app.js
// Express application configuration.
// This file configures middleware and routes in the correct order.
// server.js handles the actual HTTP server binding.
//
// Middleware order matters in Express:
//   1. Security headers (helmet)
//   2. CORS
//   3. Request parsing
//   4. Rate limiting
//   5. Logging
//   6. Routes
//   7. 404 handler
//   8. Global error handler  ← MUST be last

import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import cookieParser from "cookie-parser";

import { corsOptions } from "./config/cors.js";
import { env } from "./config/env.js";
import { globalLimiter } from "./middlewares/rateLimiter.middleware.js";
import notFoundMiddleware from "./middlewares/notFound.middleware.js";
import errorMiddleware from "./middlewares/error.middleware.js";
import router from "./routes/index.js";

const app = express();

// ── Security ──────────────────────────────────────────────────────────────────
app.use(helmet());          // Sets secure HTTP headers (X-Frame-Options, CSP, etc.)
app.use(cors(corsOptions)); // CORS — must come before routes

// ── Request parsing ───────────────────────────────────────────────────────────
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());    // Required for httpOnly refresh token cookie

// ── Rate limiting ─────────────────────────────────────────────────────────────
app.use(globalLimiter);

// ── Logging ───────────────────────────────────────────────────────────────────
if (env.NODE_ENV === "development") {
  app.use(morgan("dev")); // Colourized, concise format
} else {
  app.use(morgan("combined")); // Apache-style for log aggregators
}

// ── API routes ────────────────────────────────────────────────────────────────
app.use("/api/v1", router);

// ── Root check ────────────────────────────────────────────────────────────────
app.get("/", (_req, res) => {
  res.json({ message: "Welcome to Traveloop API", docs: "/api/v1/health" });
});

// ── Error handling ────────────────────────────────────────────────────────────
// ORDER IS CRITICAL: 404 first, then error handler
app.use(notFoundMiddleware);
app.use(errorMiddleware);

export default app;
