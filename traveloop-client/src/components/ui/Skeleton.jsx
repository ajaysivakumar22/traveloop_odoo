// src/components/ui/Skeleton.jsx
import { clsx } from "clsx";

const Skeleton = ({ className, ...props }) => {
  return (
    <div
      className={clsx(
        "animate-pulse rounded-lg bg-surface-800/80 backdrop-blur-sm",
        className
      )}
      {...props}
    />
  );
};

export default Skeleton;
