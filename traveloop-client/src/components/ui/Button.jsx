// src/components/ui/Button.jsx
import { clsx } from "clsx";
import Spinner from "./Spinner.jsx";

const variants = {
  primary: "bg-brand-600 hover:bg-brand-500 text-white shadow-glow hover:shadow-lg",
  secondary: "bg-surface-800 hover:bg-surface-700 text-surface-100 border border-surface-700",
  ghost:   "hover:bg-surface-800 text-surface-300 hover:text-surface-100",
  danger:  "bg-red-600 hover:bg-red-500 text-white",
  outline: "border border-brand-600 text-brand-400 hover:bg-brand-600/10",
};

const sizes = {
  sm: "px-3 py-1.5 text-sm gap-1.5",
  md: "px-4 py-2 text-sm gap-2",
  lg: "px-5 py-2.5 text-base gap-2",
};

const Button = ({
  children,
  variant = "primary",
  size = "md",
  loading = false,
  disabled = false,
  icon: Icon,
  iconRight: IconRight,
  className,
  type = "button",
  ...props
}) => (
  <button
    type={type}
    disabled={disabled || loading}
    className={clsx(
      "inline-flex items-center justify-center font-medium rounded-lg",
      "transition-all duration-200 cursor-pointer select-none active:scale-[0.98]",
      "disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100",
      variants[variant],
      sizes[size],
      className
    )}
    {...props}
  >
    {loading ? (
      <Spinner size="sm" />
    ) : Icon ? (
      <Icon className="w-4 h-4 shrink-0" />
    ) : null}
    {children}
    {IconRight && !loading && <IconRight className="w-4 h-4 shrink-0" />}
  </button>
);

export default Button;
