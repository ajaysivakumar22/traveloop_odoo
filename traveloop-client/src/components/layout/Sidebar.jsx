// src/components/layout/Sidebar.jsx
import { NavLink, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard, Plus, Globe, Settings, ChevronRight,
} from "lucide-react";
import { clsx } from "clsx";
import { useUiStore } from "../../store/uiStore.js";
import { useTripStore } from "../../store/tripStore.js";
import { ROUTES, buildPath } from "../../router/routes.js";

const navItems = [
  { label: "Dashboard", icon: LayoutDashboard, to: ROUTES.DASHBOARD },
];

const NavItem = ({ icon: Icon, label, to }) => (
  <NavLink
    to={to}
    className={({ isActive }) =>
      clsx(
        "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-150",
        isActive
          ? "bg-brand-600/15 text-brand-400 border border-brand-600/20"
          : "text-surface-400 hover:text-surface-200 hover:bg-surface-800"
      )
    }
  >
    <Icon className="w-4 h-4 shrink-0" />
    <span className="truncate">{label}</span>
  </NavLink>
);

const Sidebar = () => {
  const { sidebarOpen } = useUiStore();
  const { trips } = useTripStore();
  const navigate = useNavigate();

  return (
    <>
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => useUiStore.getState().setSidebarOpen(false)}
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
          />
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {sidebarOpen && (
          <motion.aside
            initial={{ x: -280, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -280, opacity: 0 }}
            transition={{ type: "spring", stiffness: 350, damping: 30 }}
            className="fixed lg:static inset-y-0 left-0 z-50 w-[260px] shrink-0 h-full border-r border-surface-800 bg-surface-950 overflow-hidden flex flex-col shadow-2xl lg:shadow-none"
          >
          <div className="flex flex-col gap-1 p-3 flex-1 overflow-y-auto">
            {/* Main nav */}
            <div className="mb-2">
              {navItems.map((item) => (
                <NavItem key={item.to} {...item} />
              ))}
            </div>

            {/* New trip CTA */}
            <button
              onClick={() => navigate(ROUTES.CREATE_TRIP)}
              className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-surface-400 hover:text-brand-400 hover:bg-brand-600/10 transition-all duration-150 border border-dashed border-surface-700 hover:border-brand-600/40 mt-1"
            >
              <Plus className="w-4 h-4" />
              New Trip
            </button>

            {/* Recent trips */}
            {trips.length > 0 && (
              <div className="mt-4">
                <p className="text-[11px] font-semibold uppercase tracking-widest text-surface-600 px-3 mb-2">
                  Recent Trips
                </p>
                <div className="flex flex-col gap-0.5">
                  {trips.slice(0, 6).map((trip) => (
                    <NavLink
                      key={trip.id}
                      to={buildPath(ROUTES.TRIP, { tripId: trip.id })}
                      className={({ isActive }) =>
                        clsx(
                          "flex items-center gap-2.5 px-3 py-1.5 rounded-lg text-sm transition-all duration-150 group",
                          isActive
                            ? "text-brand-400 bg-brand-600/10"
                            : "text-surface-400 hover:text-surface-200 hover:bg-surface-800"
                        )
                      }
                    >
                      <Globe className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">{trip.title}</span>
                    </NavLink>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Bottom settings */}
          <div className="p-3 border-t border-surface-800">
            <button className="flex items-center gap-3 w-full px-3 py-2 rounded-lg text-sm font-medium text-surface-400 hover:text-surface-200 hover:bg-surface-800 transition-all">
              <Settings className="w-4 h-4" />
              Settings
            </button>
          </div>
        </motion.aside>
      )}
      </AnimatePresence>
    </>
  );
};

export default Sidebar;
