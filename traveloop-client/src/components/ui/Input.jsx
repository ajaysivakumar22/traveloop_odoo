// src/components/ui/Input.jsx
import { clsx } from "clsx";

const Input = ({
  label,
  error,
  helperText,
  id,
  className,
  type = "text",
  required,
  ...props
}) => {
  const inputId = id || label?.toLowerCase().replace(/\s+/g, "-");

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={inputId} className="text-sm font-medium text-surface-300">
          {label}
          {required && <span className="text-red-400 ml-1">*</span>}
        </label>
      )}
      <input
        id={inputId}
        type={type}
        className={clsx(
          "w-full rounded-lg px-3.5 py-2.5 text-sm",
          "bg-surface-800 border text-surface-100 placeholder-surface-500",
          "transition-colors duration-150 outline-none",
          error
            ? "border-red-500 focus:border-red-400 focus:ring-2 focus:ring-red-500/20"
            : "border-surface-700 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20",
          className
        )}
        {...props}
      />
      {error && <p className="text-xs text-red-400 flex items-center gap-1">{error}</p>}
      {helperText && !error && (
        <p className="text-xs text-surface-500">{helperText}</p>
      )}
    </div>
  );
};

export default Input;
