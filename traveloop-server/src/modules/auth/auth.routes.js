// src/modules/auth/auth.routes.js
// Auth route definitions.
// All routes under /api/v1/auth — mounted by src/routes/index.js.

import { Router } from "express";
import { authLimiter } from "../../middlewares/rateLimiter.middleware.js";
import protect from "../../middlewares/auth.middleware.js";
import validate from "../../middlewares/validate.middleware.js";
import { registerSchema, loginSchema } from "./auth.schema.js";
import {
  registerController,
  loginController,
  refreshController,
  logoutController,
  getMeController,
} from "./auth.controller.js";

const router = Router();

// POST /auth/register — rate-limited + validated
router.post("/register", authLimiter, validate(registerSchema), registerController);

// POST /auth/login — rate-limited + validated
router.post("/login", authLimiter, validate(loginSchema), loginController);

// POST /auth/refresh — reads httpOnly cookie (no body needed)
router.post("/refresh", refreshController);

// POST /auth/logout — requires valid access token
router.post("/logout", protect, logoutController);

// GET /auth/me — requires valid access token
router.get("/me", protect, getMeController);

export default router;
