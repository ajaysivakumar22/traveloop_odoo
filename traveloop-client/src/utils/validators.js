// src/utils/validators.js
export const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

export const isStrongPassword = (password) => password.length >= 8;

export const required = (value) => (value?.trim() ? undefined : "This field is required");
