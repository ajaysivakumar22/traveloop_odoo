// src/api/authApi.js
import api from "../utils/axiosInstance.js";

export const register = (data) => api.post("/auth/register", data);
export const login    = (data) => api.post("/auth/login", data);
export const refresh  = ()     => api.post("/auth/refresh");
export const logout   = ()     => api.post("/auth/logout");
export const getMe    = ()     => api.get("/auth/me");
