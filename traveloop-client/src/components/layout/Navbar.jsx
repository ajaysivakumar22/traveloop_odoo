// src/components/layout/Navbar.jsx
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Globe, Menu, Bell, LogOut, User } from "lucide-react";
import { useAuthStore } from "../../store/authStore.js";
import { useUiStore } from "../../store/uiStore.js";
import { logout } from "../../api/authApi.js";
import { ROUTES } from "../../router/routes.js";
import Avatar from "../ui/Avatar.jsx";
import toast from "react-hot-toast";
import { clsx } from "clsx";

const Navbar = () => {
  const { user, logout: clearAuth } = useAuthStore();
  const { toggleSidebar } = useUiStore();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
    } finally {
      clearAuth();
      navigate(ROUTES.LOGIN);
      toast.success("Logged out successfully");
    }
  };

  return (
    <header className="h-14 shrink-0 flex items-center px-4 gap-3 border-b border-surface-800 bg-surface-950/80 backdrop-blur-md sticky top-0 z-30">
      {/* Sidebar toggle */}
      <button
        onClick={toggleSidebar}
        className="p-1.5 rounded-lg hover:bg-surface-800 text-surface-400 hover:text-surface-200 transition-colors"
        aria-label="Toggle sidebar"
      >
        <Menu className="w-5 h-5" />
      </button>

      {/* Logo */}
      <Link to={ROUTES.DASHBOARD} className="flex items-center gap-2 mr-auto">
        <div className="w-7 h-7 rounded-lg bg-brand-600 flex items-center justify-center">
          <Globe className="w-4 h-4 text-white" />
        </div>
        <span className="font-display font-bold text-surface-100 text-base hidden sm:block">
          Traveloop
        </span>
      </Link>

      {/* Right actions */}
      <div className="flex items-center gap-2">
        <button className="p-1.5 rounded-lg hover:bg-surface-800 text-surface-400 hover:text-surface-200 transition-colors">
          <Bell className="w-5 h-5" />
        </button>

        {/* User menu */}
        <div className="flex items-center gap-2.5 pl-2 border-l border-surface-800">
          <Avatar name={user?.name} size="sm" />
          <span className="text-sm font-medium text-surface-200 hidden md:block">
            {user?.name?.split(" ")[0]}
          </span>
        </div>

        <button
          onClick={handleLogout}
          className="p-1.5 rounded-lg hover:bg-red-500/10 text-surface-400 hover:text-red-400 transition-colors"
          aria-label="Logout"
          title="Logout"
        >
          <LogOut className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
};

export default Navbar;
