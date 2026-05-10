// src/components/ui/EmptyState.jsx
import { motion } from "framer-motion";

const EmptyState = ({ icon: Icon, title, description, action }) => (
  <motion.div 
    initial={{ opacity: 0, scale: 0.95, y: 10 }}
    animate={{ opacity: 1, scale: 1, y: 0 }}
    transition={{ duration: 0.4, ease: "easeOut" }}
    className="flex flex-col items-center justify-center py-20 text-center gap-5 w-full bg-surface-900/40 border border-surface-800/50 backdrop-blur-sm rounded-3xl"
  >
    {Icon && (
      <div className="relative">
        <div className="absolute inset-0 bg-brand-500/20 blur-xl rounded-full" />
        <div className="relative w-20 h-20 rounded-3xl bg-surface-800 border border-surface-700 shadow-xl flex items-center justify-center transform -rotate-3 hover:rotate-0 transition-transform duration-300">
          <Icon className="w-10 h-10 text-surface-400" />
        </div>
      </div>
    )}
    <div className="space-y-2 max-w-sm mt-2">
      <h3 className="text-xl font-bold text-surface-100 font-display">{title}</h3>
      {description && <p className="text-sm text-surface-400 leading-relaxed">{description}</p>}
    </div>
    {action && <div className="mt-2">{action}</div>}
  </motion.div>
);

export default EmptyState;
