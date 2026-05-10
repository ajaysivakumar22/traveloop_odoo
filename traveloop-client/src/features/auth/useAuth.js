// src/features/auth/useAuth.js
// Auth-specific hook — wraps API calls with store updates and toast feedback.

import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import toast from "react-hot-toast";
import { login, register, refresh, getMe } from "../../api/authApi.js";
import { useAuthStore } from "../../store/authStore.js";
import { ROUTES } from "../../router/routes.js";

export const useAuth = () => {
  const { setAuth, logout, setLoading } = useAuthStore();
  const navigate = useNavigate();
  const location = useLocation();
  const [loading, setLocalLoading] = useState(false);

  const redirectAfterLogin = () => {
    const from = location.state?.from?.pathname || ROUTES.DASHBOARD;
    navigate(from, { replace: true });
  };

  const handleLogin = async (credentials) => {
    setLocalLoading(true);
    try {
      const { data } = await login(credentials);
      const { user, accessToken } = data.data;
      setAuth(user, accessToken);
      toast.success(`Welcome back, ${user.name.split(" ")[0]}! 👋`);
      redirectAfterLogin();
    } catch (err) {
      toast.error(err.response?.data?.message || "Login failed");
    } finally {
      setLocalLoading(false);
    }
  };

  const handleRegister = async (formData) => {
    setLocalLoading(true);
    try {
      const { data } = await register(formData);
      const { user, accessToken } = data.data;
      setAuth(user, accessToken);
      toast.success(`Welcome to Traveloop, ${user.name.split(" ")[0]}! 🌍`);
      navigate(ROUTES.DASHBOARD, { replace: true });
    } catch (err) {
      toast.error(err.response?.data?.message || "Registration failed");
    } finally {
      setLocalLoading(false);
    }
  };

  // Called once on app mount to restore session from refresh token cookie
  const restoreSession = async () => {
    setLoading(true);
    try {
      const { data: refreshData } = await refresh();
      const newToken = refreshData.data.accessToken;
      const { data: meData } = await getMe();
      setAuth(meData.data.user, newToken);
    } catch {
      logout(); // No valid cookie — stay logged out
    }
  };

  return { handleLogin, handleRegister, restoreSession, loading };
};
