// src/components/ui/Spinner.jsx
import { clsx } from "clsx";

const sizes = {
  sm: "w-4 h-4 border-2",
  md: "w-7 h-7 border-2",
  lg: "w-10 h-10 border-[3px]",
};

const Spinner = ({ size = "md", className }) => (
  <div
    role="status"
    aria-label="Loading"
    className={clsx(
      "rounded-full border-surface-600 border-t-brand-500 animate-spin",
      sizes[size],
      className
    )}
  />
);

export default Spinner;
