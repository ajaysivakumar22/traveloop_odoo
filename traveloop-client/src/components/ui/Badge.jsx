// src/components/ui/Badge.jsx
import { clsx } from "clsx";

const colorMap = {
  blue:   "bg-blue-500/15 text-blue-300 border-blue-500/30",
  green:  "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
  purple: "bg-violet-500/15 text-violet-300 border-violet-500/30",
  red:    "bg-red-500/15 text-red-300 border-red-500/30",
  amber:  "bg-amber-500/15 text-amber-300 border-amber-500/30",
  gray:   "bg-surface-700/50 text-surface-300 border-surface-600",
};

const Badge = ({ label, color = "gray", className }) => (
  <span
    className={clsx(
      "inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border",
      colorMap[color],
      className
    )}
  >
    {label}
  </span>
);

export default Badge;
