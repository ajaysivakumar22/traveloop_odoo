// src/App.jsx
import { useEffect } from "react";
import { BrowserRouter } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import AppRouter from "./router/AppRouter.jsx";
import { useAuth } from "./features/auth/useAuth.js";

const AppContent = () => {
  const { restoreSession } = useAuth();

  useEffect(() => {
    restoreSession();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return <AppRouter />;
};

const App = () => (
  <BrowserRouter>
    <AppContent />
    <Toaster
      position="top-center"
      toastOptions={{
        duration: 4000,
        style: {
          background: "#27272a",
          color: "#f4f4f5",
          border: "1px solid #3f3f46",
          borderRadius: "0.75rem",
          fontSize: "0.875rem",
        },
        success: {
          iconTheme: { primary: "#34d399", secondary: "#27272a" },
        },
        error: {
          iconTheme: { primary: "#ef4444", secondary: "#27272a" },
        },
      }}
    />
  </BrowserRouter>
);

export default App;
