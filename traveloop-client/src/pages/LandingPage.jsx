// src/pages/LandingPage.jsx
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Globe, ArrowRight, MapPin, Wallet, Package, FileText } from "lucide-react";
import Button from "../components/ui/Button.jsx";
import { ROUTES } from "../router/routes.js";
import { usePageTitle } from "../hooks/usePageTitle.js";

const features = [
  { icon: MapPin,   title: "Itinerary Builder",  desc: "Drag-and-drop day planner for every city" },
  { icon: Wallet,   title: "Budget Tracker",      desc: "Track every expense with visual breakdowns" },
  { icon: Package,  title: "Packing Lists",       desc: "Never forget what matters for your trip" },
  { icon: FileText, title: "Trip Notes",           desc: "Rich notes and travel insights, always handy" },
];

const LandingPage = () => {
  usePageTitle("Plan Your Journey");
  return (
    <div className="min-h-screen bg-mesh flex flex-col">
      {/* Nav */}
      <nav className="flex items-center justify-between px-6 py-4 border-b border-surface-800">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-brand-600 flex items-center justify-center">
            <Globe className="w-4 h-4 text-white" />
          </div>
          <span className="font-display font-bold text-lg text-white">Traveloop</span>
        </div>
        <div className="flex items-center gap-3">
          <Link to={ROUTES.LOGIN}>
            <Button variant="ghost" size="sm">Sign in</Button>
          </Link>
          <Link to={ROUTES.REGISTER}>
            <Button size="sm">Get started</Button>
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="space-y-6 max-w-3xl"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-brand-600/30 bg-brand-600/10 text-brand-400 text-sm font-medium">
            <Globe className="w-3.5 h-3.5" />
            Your all-in-one travel planner
          </div>

          <h1 className="font-display font-bold text-5xl md:text-6xl text-white leading-tight">
            Plan trips that{" "}
            <span className="gradient-text">feel like adventures</span>
          </h1>

          <p className="text-surface-400 text-lg max-w-xl mx-auto leading-relaxed">
            Build detailed itineraries, track your travel budget, manage packing lists, and share trips with friends — all in one beautiful app.
          </p>

          <div className="flex gap-4 justify-center flex-wrap">
            <Link to={ROUTES.REGISTER}>
              <Button size="lg" iconRight={ArrowRight}>
                Start planning free
              </Button>
            </Link>
            <Link to={ROUTES.LOGIN}>
              <Button size="lg" variant="secondary">
                Sign in
              </Button>
            </Link>
          </div>
        </motion.div>

        {/* Features grid */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-20 w-full max-w-4xl"
        >
          {features.map(({ icon: Icon, title, desc }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + i * 0.1 }}
              className="glass rounded-xl p-4 text-left space-y-2.5 hover:border-brand-600/30 transition-all duration-200"
            >
              <div className="w-9 h-9 rounded-lg bg-brand-600/10 border border-brand-600/20 flex items-center justify-center">
                <Icon className="w-4.5 h-4.5 text-brand-400" />
              </div>
              <div>
                <p className="font-semibold text-surface-100 text-sm font-display">{title}</p>
                <p className="text-surface-500 text-xs mt-0.5">{desc}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default LandingPage;
