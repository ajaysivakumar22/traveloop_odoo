// src/utils/generateShareToken.js
// Generates a cryptographically random, URL-safe slug for public trip sharing.
// nanoid is crypto-safe and produces compact, unguessable IDs.

import { nanoid } from "nanoid";

const SHARE_TOKEN_LENGTH = 12;

/**
 * Generate a unique share token slug.
 * @returns {string} e.g. "V1StGXR8_Z5j"
 */
export const generateShareToken = () => nanoid(SHARE_TOKEN_LENGTH);
