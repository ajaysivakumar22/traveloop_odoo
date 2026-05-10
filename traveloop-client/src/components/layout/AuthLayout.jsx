// src/components/layout/AuthLayout.jsx
// Full-page layout for Login and Register pages.
// Split: decorative left panel + form right panel.

import { motion } from "framer-motion";
import { Globe, MapPin, Compass } from "lucide-react";
import { Link } from "react-router-dom";
import { ROUTES } from "../../router/routes.js";

const floatingIcons = [
  { icon: MapPin,   x: "15%", y: "25%", delay: 0 },
  { icon: Compass,  x: "75%", y: "20%", delay: 0.4 },
  { icon: Globe,    x: "80%", y: "70%", delay: 0.8 },
  { icon: MapPin,   x: "20%", y: "75%", delay: 1.2 },
];

const AuthLayout = ({ children, title, subtitle }) => (
  <div className="min-h-screen flex bg-surface-950">
    {/* ── Left decorative panel ───────────────────────── */}
    <div className="hidden lg:flex flex-col w-[45%] relative overflow-hidden bg-gradient-to-br from-brand-900 via-surface-900 to-surface-950 border-r border-surface-800">
      {/* Radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_30%_40%,rgba(37,99,235,0.18),transparent)]" />

      {/* Floating icons */}
      {floatingIcons.map(({ icon: Icon, x, y, delay }, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay, duration: 0.5, ease: "backOut" }}
          style={{ left: x, top: y }}
          className="absolute w-10 h-10 rounded-xl bg-surface-800/60 border border-surface-700/50 flex items-center justify-center backdrop-blur-sm"
        >
          <Icon className="w-5 h-5 text-brand-400" />
        </motion.div>
      ))}

      {/* Content */}
      <div className="relative z-10 flex flex-col h-full justify-between p-10">
        <Link to={ROUTES.HOME} className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-brand-600 flex items-center justify-center shadow-glow">
            <Globe className="w-5 h-5 text-white" />
          </div>
          <span className="font-display font-bold text-xl text-white">Traveloop</span>
        </Link>

        <div className="space-y-4">
          <h1 className="font-display font-bold text-4xl text-white leading-tight">
            Plan trips that{" "}
            <span className="gradient-text">feel like adventures</span>
          </h1>
          <p className="text-surface-400 text-lg leading-relaxed max-w-sm">
            Build itineraries, track budgets, manage packing lists — everything in one beautiful place.
          </p>
        </div>

        <div className="flex gap-6 text-sm text-surface-500">
          <span>✈️ Itinerary builder</span>
          <span>💰 Budget tracker</span>
          <span>🧳 Packing lists</span>
        </div>
      </div>
    </div>

    {/* ── Right form panel ────────────────────────────── */}
    <div className="flex-1 flex flex-col items-center justify-center px-6 py-10">
      {/* Mobile logo */}
      <Link to={ROUTES.HOME} className="flex items-center gap-2 mb-8 lg:hidden">
        <div className="w-8 h-8 rounded-lg bg-brand-600 flex items-center justify-center">
          <Globe className="w-4 h-4 text-white" />
        </div>
        <span className="font-display font-bold text-lg text-white">Traveloop</span>
      </Link>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="w-full max-w-md"
      >
        <div className="mb-8">
          <h2 className="font-display font-bold text-2xl text-surface-100">{title}</h2>
          {subtitle && <p className="text-surface-400 mt-1.5 text-sm">{subtitle}</p>}
        </div>
        {children}
      </motion.div>
    </div>
  </div>
);

export default AuthLayout;
