// server.js
// Application entry point.
// Responsible for starting the HTTP server and handling process-level events.
// Imports are done in order: env first (validates config), then app.

import "./src/config/env.js"; // Validate env vars before anything else
import app from "./src/app.js";
import { env } from "./src/config/env.js";
import prisma from "./src/config/db.js";

const PORT = parseInt(env.PORT, 10);

// ── Startup ───────────────────────────────────────────────────────────────────
const server = app.listen(PORT, async () => {
  // Test DB connection on startup — fail fast if DB is unreachable
  try {
    await prisma.$connect();
    console.log("✅ Database connected");
  } catch (err) {
    console.error("❌ Database connection failed:", err.message);
    process.exit(1);
  }

  console.log(`
╔═══════════════════════════════════════╗
║        🌍  Traveloop API              ║
║───────────────────────────────────────║
║  ENV:    ${env.NODE_ENV.padEnd(28)}║
║  PORT:   ${String(PORT).padEnd(28)}║
║  ORIGIN: ${env.CLIENT_URL.padEnd(28)}║
╚═══════════════════════════════════════╝
  `);
});

// ── Graceful shutdown ─────────────────────────────────────────────────────────
// Closes the server gracefully on process termination signals.
// This allows in-flight requests to complete before shutting down.

const shutdown = async (signal) => {
  console.log(`\n${signal} received. Shutting down gracefully...`);
  server.close(async () => {
    await prisma.$disconnect();
    console.log("💤 Server closed. Goodbye!");
    process.exit(0);
  });

  // Force exit after 10s if graceful shutdown hangs
  setTimeout(() => {
    console.error("Forced shutdown after timeout.");
    process.exit(1);
  }, 10_000);
};

process.on("SIGTERM", () => shutdown("SIGTERM")); // Railway, Docker stop
process.on("SIGINT",  () => shutdown("SIGINT"));  // Ctrl+C in terminal

// ── Unhandled rejections ──────────────────────────────────────────────────────
process.on("unhandledRejection", (reason) => {
  console.error("💥 Unhandled Promise Rejection:", reason);
  // Don't crash in development — just log. Crash in production.
  if (env.NODE_ENV === "production") process.exit(1);
});

process.on("uncaughtException", (err) => {
  console.error("💥 Uncaught Exception:", err);
  process.exit(1);
});
