// src/config/cors.js
// CORS configuration object passed to the `cors` middleware in app.js.
// Restricts access to the known frontend origin.

import { env } from "./env.js";

export const corsOptions = {
  origin: env.CLIENT_URL,
  credentials: true,             // Allow cookies (refresh token)
  methods: ["GET", "POST", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
};
