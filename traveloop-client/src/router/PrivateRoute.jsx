// src/router/PrivateRoute.jsx
// Auth guard — redirects unauthenticated users to /login.
// While the session restore check is loading, shows a full-screen spinner.

import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuthStore } from "../store/authStore.js";
import Spinner from "../components/ui/Spinner.jsx";
import { ROUTES } from "./routes.js";

const PrivateRoute = () => {
  const { isAuthenticated, isLoading } = useAuthStore();
  const location = useLocation();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-surface-950">
        <Spinner size="lg" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to={ROUTES.LOGIN} state={{ from: location }} replace />;
  }

  return <Outlet />;
};

export default PrivateRoute;
