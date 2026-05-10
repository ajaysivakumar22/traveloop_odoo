// src/utils/jwt.js
// JWT helpers — sign and verify access + refresh tokens.
// Access token: short-lived (15m), used in Authorization header.
// Refresh token: long-lived (7d), stored hashed in DB + sent as httpOnly cookie.

import jwt from "jsonwebtoken";
import { env } from "../config/env.js";

/**
 * Sign an access token.
 * @param {object} payload - { id, email, name }
 * @returns {string} JWT string
 */
export const signAccessToken = (payload) =>
  jwt.sign(payload, env.JWT_ACCESS_SECRET, {
    expiresIn: env.JWT_ACCESS_EXPIRES_IN,
  });

/**
 * Sign a refresh token.
 * @param {object} payload - { id, email, name }
 * @returns {string} JWT string
 */
export const signRefreshToken = (payload) =>
  jwt.sign(payload, env.JWT_REFRESH_SECRET, {
    expiresIn: env.JWT_REFRESH_EXPIRES_IN,
  });

/**
 * Verify an access token.
 * @param {string} token
 * @returns {object} decoded payload
 * @throws {JsonWebTokenError | TokenExpiredError}
 */
export const verifyAccessToken = (token) =>
  jwt.verify(token, env.JWT_ACCESS_SECRET);

/**
 * Verify a refresh token.
 * @param {string} token
 * @returns {object} decoded payload
 * @throws {JsonWebTokenError | TokenExpiredError}
 */
export const verifyRefreshToken = (token) =>
  jwt.verify(token, env.JWT_REFRESH_SECRET);

/**
 * Convert expiry string like "15m" or "7d" to milliseconds.
 * Used to set cookie maxAge and DB expiresAt.
 * @param {string} expiry - e.g. "15m", "2h", "7d"
 * @returns {number} milliseconds
 */
export const parseExpiryToMs = (expiry) => {
  const units = { s: 1000, m: 60_000, h: 3_600_000, d: 86_400_000 };
  const match = expiry.match(/^(\d+)([smhd])$/);
  if (!match) throw new Error(`Invalid expiry format: ${expiry}`);
  return parseInt(match[1], 10) * units[match[2]];
};
