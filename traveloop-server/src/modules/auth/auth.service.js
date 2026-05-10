// src/modules/auth/auth.service.js
// All authentication business logic lives here.
// Controllers are thin — they call service methods and send responses.
// Services talk to Prisma and throw errors that bubble up to errorMiddleware.

import prisma from "../../config/db.js";
import { env } from "../../config/env.js";
import { hashPassword, comparePassword, hashToken, compareToken } from "../../utils/bcrypt.js";
import {
  signAccessToken,
  signRefreshToken,
  verifyRefreshToken,
  parseExpiryToMs,
} from "../../utils/jwt.js";

// ─── Helpers ──────────────────────────────────────────────────────────────────

/**
 * Build the access token payload.
 * Keep this minimal — it's embedded in every request.
 */
const buildTokenPayload = (user) => ({
  id: user.id,
  email: user.email,
  name: user.name,
});

/**
 * Set the refresh token as an httpOnly cookie.
 */
export const setRefreshTokenCookie = (res, token) => {
  res.cookie("refreshToken", token, {
    httpOnly: true,                                // JS cannot read this
    secure: env.COOKIE_SECURE,                    // HTTPS only in production
    sameSite: "strict",                            // CSRF protection
    maxAge: parseExpiryToMs(env.JWT_REFRESH_EXPIRES_IN),
    path: "/api/v1/auth",                          // Cookie only sent to auth endpoints
  });
};

/**
 * Clear the refresh token cookie on logout.
 */
export const clearRefreshTokenCookie = (res) => {
  res.clearCookie("refreshToken", { path: "/api/v1/auth" });
};

// ─── Service Methods ──────────────────────────────────────────────────────────

/**
 * Register a new user.
 * Throws if email is already taken.
 */
export const register = async ({ name, email, password }) => {
  const existingUser = await prisma.user.findUnique({ where: { email } });

  if (existingUser) {
    const err = new Error("An account with this email already exists");
    err.status = 409;
    throw err;
  }

  const passwordHash = await hashPassword(password);

  const user = await prisma.user.create({
    data: { name, email, passwordHash },
    select: { id: true, email: true, name: true, avatarUrl: true, createdAt: true },
  });

  const payload = buildTokenPayload(user);
  const accessToken = signAccessToken(payload);
  const refreshToken = signRefreshToken(payload);

  // Store hashed refresh token for rotation + revocation
  await prisma.refreshToken.create({
    data: {
      tokenHash: await hashToken(refreshToken),
      userId: user.id,
      expiresAt: new Date(Date.now() + parseExpiryToMs(env.JWT_REFRESH_EXPIRES_IN)),
    },
  });

  return { user, accessToken, refreshToken };
};

/**
 * Login with email and password.
 * Throws on invalid credentials (same message for both email and password
 * to prevent user enumeration attacks).
 */
export const login = async ({ email, password }) => {
  const user = await prisma.user.findUnique({ where: { email } });

  // Always compare even if user not found — prevents timing attacks
  const dummyHash = "$2a$12$dummyhashforpreventingtimingattacks1234567890123456789";
  const isValid = user
    ? await comparePassword(password, user.passwordHash)
    : await comparePassword(password, dummyHash);

  if (!user || !isValid) {
    const err = new Error("Invalid email or password");
    err.status = 401;
    throw err;
  }

  const safeUser = {
    id: user.id,
    email: user.email,
    name: user.name,
    avatarUrl: user.avatarUrl,
    createdAt: user.createdAt,
  };

  const payload = buildTokenPayload(safeUser);
  const accessToken = signAccessToken(payload);
  const refreshToken = signRefreshToken(payload);

  // Store hashed refresh token
  await prisma.refreshToken.create({
    data: {
      tokenHash: await hashToken(refreshToken),
      userId: user.id,
      expiresAt: new Date(Date.now() + parseExpiryToMs(env.JWT_REFRESH_EXPIRES_IN)),
    },
  });

  return { user: safeUser, accessToken, refreshToken };
};

/**
 * Rotate refresh token — exchange old for new pair.
 * Implements refresh token rotation: each refresh token can only be used once.
 * If a token is reused, it indicates theft — revoke ALL tokens for that user.
 */
export const refreshTokens = async (incomingToken) => {
  if (!incomingToken) {
    const err = new Error("Refresh token required");
    err.status = 401;
    throw err;
  }

  // Verify JWT signature first (fast, no DB hit)
  let decoded;
  try {
    decoded = verifyRefreshToken(incomingToken);
  } catch {
    const err = new Error("Invalid or expired refresh token");
    err.status = 401;
    throw err;
  }

  // Find all refresh tokens for this user and check if incoming matches one
  const storedTokens = await prisma.refreshToken.findMany({
    where: {
      userId: decoded.id,
      expiresAt: { gt: new Date() }, // Only non-expired tokens
    },
  });

  // Check if the incoming token matches any stored hash
  let matchedToken = null;
  for (const stored of storedTokens) {
    const isMatch = await compareToken(incomingToken, stored.tokenHash);
    if (isMatch) {
      matchedToken = stored;
      break;
    }
  }

  if (!matchedToken) {
    // Token not found — possible reuse attack. Revoke ALL tokens for user.
    await prisma.refreshToken.deleteMany({ where: { userId: decoded.id } });
    const err = new Error("Token reuse detected. Please log in again.");
    err.status = 401;
    throw err;
  }

  // Delete the used token (one-time use)
  await prisma.refreshToken.delete({ where: { id: matchedToken.id } });

  // Fetch fresh user data for the new payload
  const user = await prisma.user.findUnique({
    where: { id: decoded.id },
    select: { id: true, email: true, name: true, avatarUrl: true },
  });

  if (!user) {
    const err = new Error("User no longer exists");
    err.status = 401;
    throw err;
  }

  const payload = buildTokenPayload(user);
  const newAccessToken = signAccessToken(payload);
  const newRefreshToken = signRefreshToken(payload);

  // Store new refresh token hash
  await prisma.refreshToken.create({
    data: {
      tokenHash: await hashToken(newRefreshToken),
      userId: user.id,
      expiresAt: new Date(Date.now() + parseExpiryToMs(env.JWT_REFRESH_EXPIRES_IN)),
    },
  });

  return { user, accessToken: newAccessToken, refreshToken: newRefreshToken };
};

/**
 * Logout — revoke all refresh tokens for the user.
 * This logs out all sessions (browser tabs, devices).
 * For single-device logout only, delete by tokenHash instead.
 */
export const logout = async (userId) => {
  await prisma.refreshToken.deleteMany({ where: { userId } });
};

/**
 * Get current user profile.
 */
export const getMe = async (userId) => {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: {
      id: true,
      email: true,
      name: true,
      avatarUrl: true,
      createdAt: true,
      _count: { select: { trips: true } },
    },
  });

  if (!user) {
    const err = new Error("User not found");
    err.status = 404;
    throw err;
  }

  return user;
};
