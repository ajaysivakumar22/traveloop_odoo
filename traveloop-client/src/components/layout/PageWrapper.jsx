// src/components/layout/PageWrapper.jsx
// Standard wrapper for authenticated pages.
// Includes Navbar + Sidebar layout shell.

import { useEffect } from "react";
import { motion } from "framer-motion";
import Navbar from "./Navbar.jsx";
import Sidebar from "./Sidebar.jsx";
import { useTripStore } from "../../store/tripStore.js";

const pageVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.22, ease: "easeOut" } },
};

const PageWrapper = ({ children, className = "" }) => {
  const { fetchTrips } = useTripStore();

  useEffect(() => {
    fetchTrips();
  }, [fetchTrips]);

  return (
    <div className="flex flex-col h-screen bg-surface-950">
    <Navbar />
    <div className="flex flex-1 overflow-hidden">
      <Sidebar />
      <motion.main
        variants={pageVariants}
        initial="hidden"
        animate="visible"
        className={`flex-1 overflow-y-auto bg-mesh scroll-smooth ${className}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 sm:py-6">{children}</div>
      </motion.main>
    </div>
  </div>
  );
};

export default PageWrapper;
