// src/pages/NotFoundPage.jsx
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Globe, ArrowLeft } from "lucide-react";
import Button from "../components/ui/Button.jsx";
import { ROUTES } from "../router/routes.js";
import { usePageTitle } from "../hooks/usePageTitle.js";

const NotFoundPage = () => {
  usePageTitle("404 — Not Found");
  return (
    <div className="min-h-screen bg-mesh flex flex-col items-center justify-center text-center px-6 gap-6">
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
        className="w-20 h-20 rounded-2xl bg-surface-800 border border-surface-700 flex items-center justify-center"
      >
        <Globe className="w-10 h-10 text-surface-500" />
      </motion.div>
      <div>
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-display font-bold text-6xl text-surface-200 mb-2"
        >
          404
        </motion.h1>
        <p className="text-surface-400">This page got lost somewhere on the road.</p>
      </div>
      <Link to={ROUTES.DASHBOARD}>
        <Button icon={ArrowLeft} variant="secondary">Back to Dashboard</Button>
      </Link>
    </div>
  );
};

export default NotFoundPage;
