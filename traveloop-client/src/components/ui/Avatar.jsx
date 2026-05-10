// src/components/ui/Avatar.jsx
import { clsx } from "clsx";

const colors = [
  "bg-blue-600", "bg-violet-600", "bg-emerald-600",
  "bg-amber-600", "bg-rose-600", "bg-cyan-600",
];

const getColor = (name) => colors[name?.charCodeAt(0) % colors.length] || colors[0];

const Avatar = ({ name, src, size = "md", className }) => {
  const sizes = { sm: "w-7 h-7 text-xs", md: "w-9 h-9 text-sm", lg: "w-12 h-12 text-base" };
  const initials = name?.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase() || "?";

  if (src) {
    return (
      <img
        src={src}
        alt={name}
        className={clsx("rounded-full object-cover shrink-0", sizes[size], className)}
      />
    );
  }

  return (
    <div
      className={clsx(
        "rounded-full flex items-center justify-center font-semibold text-white shrink-0",
        getColor(name),
        sizes[size],
        className
      )}
      aria-label={name}
    >
      {initials}
    </div>
  );
};

export default Avatar;
