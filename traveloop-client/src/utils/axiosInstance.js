// src/utils/axiosInstance.js
// Axios base instance + request/response interceptors.
// Every API call in /api/** goes through this instance.
//
// Interceptor responsibilities:
//   Request  — attach accessToken from authStore to Authorization header
//   Response — on 401, silently refresh the token and retry original request

import axios from "axios";

// Token refresh state — prevents parallel refresh storms
let isRefreshing = false;
let failedQueue = [];

const processQueue = (error, token = null) => {
  failedQueue.forEach((prom) => (error ? prom.reject(error) : prom.resolve(token)));
  failedQueue = [];
};

// Lazy import of authStore to avoid circular dependency at module load time
const getAuthStore = () => import("../store/authStore.js").then((m) => m.useAuthStore);

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  withCredentials: true, // send httpOnly refresh token cookie automatically
  headers: { "Content-Type": "application/json" },
});

// ── Request interceptor — inject access token ──────────────────────────────
api.interceptors.request.use(async (config) => {
  const getStore = await getAuthStore();
  const token = getStore.getState().accessToken;
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// ── Response interceptor — silent token refresh on 401 ────────────────────
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // Skip refresh loop for auth endpoints themselves
    if (
      error.response?.status !== 401 ||
      originalRequest._retry ||
      originalRequest.url?.includes("/auth/")
    ) {
      return Promise.reject(error);
    }

    if (isRefreshing) {
      // Queue subsequent requests while refresh is in progress
      return new Promise((resolve, reject) => {
        failedQueue.push({ resolve, reject });
      }).then((token) => {
        originalRequest.headers.Authorization = `Bearer ${token}`;
        return api(originalRequest);
      });
    }

    originalRequest._retry = true;
    isRefreshing = true;

    try {
      const { data } = await api.post("/auth/refresh"); // cookie sent automatically
      const newToken = data.data.accessToken;

      // Update the store with the new token
      const getStore = await getAuthStore();
      getStore.getState().setAccessToken(newToken);

      processQueue(null, newToken);
      originalRequest.headers.Authorization = `Bearer ${newToken}`;
      return api(originalRequest);
    } catch (refreshError) {
      processQueue(refreshError, null);

      // Refresh failed — log the user out
      const getStore = await getAuthStore();
      getStore.getState().logout();
      return Promise.reject(refreshError);
    } finally {
      isRefreshing = false;
    }
  }
);

export default api;
