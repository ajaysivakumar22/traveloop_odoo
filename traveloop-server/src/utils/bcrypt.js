// src/utils/bcrypt.js
// Password + token hashing helpers using bcryptjs.
// bcryptjs is pure JS — no native build step needed.

import bcrypt from "bcryptjs";

const SALT_ROUNDS = 12; // Architecture spec: cost factor 12

/**
 * Hash a plaintext password.
 * @param {string} password
 * @returns {Promise<string>} bcrypt hash
 */
export const hashPassword = (password) => bcrypt.hash(password, SALT_ROUNDS);

/**
 * Compare plaintext password against stored hash.
 * @param {string} password
 * @param {string} hash
 * @returns {Promise<boolean>}
 */
export const comparePassword = (password, hash) => bcrypt.compare(password, hash);

/**
 * Hash a token (refresh token) for storage.
 * Uses bcrypt so stored tokens can't be reconstructed from the DB.
 * @param {string} token
 * @returns {Promise<string>} bcrypt hash
 */
export const hashToken = (token) => bcrypt.hash(token, SALT_ROUNDS);

/**
 * Compare a raw token against its stored hash.
 * @param {string} token
 * @param {string} hash
 * @returns {Promise<boolean>}
 */
export const compareToken = (token, hash) => bcrypt.compare(token, hash);
