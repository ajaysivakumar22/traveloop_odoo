// src/components/ui/Card.jsx
import { clsx } from "clsx";

const Card = ({ children, className, hover = false, onClick, padding = "md" }) => {
  const paddings = { sm: "p-3", md: "p-5", lg: "p-6", none: "" };

  return (
    <div
      onClick={onClick}
      className={clsx(
        "rounded-xl bg-surface-900 border border-surface-800",
        "transition-all duration-200",
        hover && "hover:border-surface-700 hover:bg-surface-800/80 hover:-translate-y-0.5 cursor-pointer",
        paddings[padding],
        className
      )}
    >
      {children}
    </div>
  );
};

export default Card;
