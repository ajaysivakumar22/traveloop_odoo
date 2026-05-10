// src/modules/auth/auth.controller.js
// Thin controller layer — calls service methods, sends standard responses.
// No business logic or DB calls here.

import asyncHandler from "../../utils/asyncHandler.js";
import { sendSuccess, sendCreated } from "../../utils/apiResponse.js";
import {
  register,
  login,
  refreshTokens,
  logout,
  getMe,
  setRefreshTokenCookie,
  clearRefreshTokenCookie,
} from "./auth.service.js";

/**
 * POST /auth/register
 * Create a new account and return tokens.
 */
export const registerController = asyncHandler(async (req, res) => {
  const { user, accessToken, refreshToken } = await register(req.body);
  setRefreshTokenCookie(res, refreshToken);
  sendCreated(res, { user, accessToken }, "Account created successfully");
});

/**
 * POST /auth/login
 * Login and return tokens.
 */
export const loginController = asyncHandler(async (req, res) => {
  const { user, accessToken, refreshToken } = await login(req.body);
  setRefreshTokenCookie(res, refreshToken);
  sendSuccess(res, { user, accessToken }, "Login successful");
});

/**
 * POST /auth/refresh
 * Exchange refresh token cookie for new access + refresh token pair.
 */
export const refreshController = asyncHandler(async (req, res) => {
  const incomingToken = req.cookies?.refreshToken;
  const { user, accessToken, refreshToken } = await refreshTokens(incomingToken);
  setRefreshTokenCookie(res, refreshToken);
  sendSuccess(res, { user, accessToken }, "Token refreshed");
});

/**
 * POST /auth/logout
 * Revoke all refresh tokens and clear the cookie.
 */
export const logoutController = asyncHandler(async (req, res) => {
  await logout(req.user.id);
  clearRefreshTokenCookie(res);
  sendSuccess(res, null, "Logged out successfully");
});

/**
 * GET /auth/me
 * Return the current user profile.
 */
export const getMeController = asyncHandler(async (req, res) => {
  const user = await getMe(req.user.id);
  sendSuccess(res, { user }, "User profile retrieved");
});
