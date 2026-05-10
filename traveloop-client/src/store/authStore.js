// src/store/authStore.js
// Authentication Zustand store.
// Access token lives in memory — never in localStorage (XSS safe).
// Refresh token lives in httpOnly cookie (managed by the server).

import { create } from "zustand";

export const useAuthStore = create((set) => ({
  user: null,
  accessToken: null,
  isAuthenticated: false,
  isLoading: true, // true during initial session restore

  // Called after login/register/refresh
  setAuth: (user, accessToken) =>
    set({ user, accessToken, isAuthenticated: true, isLoading: false }),

  // Update only the token (used by silent refresh)
  setAccessToken: (accessToken) => set({ accessToken }),

  // Update user profile data
  setUser: (user) => set({ user }),

  // Clear all auth state (on logout or refresh failure)
  logout: () =>
    set({ user: null, accessToken: null, isAuthenticated: false, isLoading: false }),

  // Signal that session restore check is complete
  setLoading: (isLoading) => set({ isLoading }),
}));
