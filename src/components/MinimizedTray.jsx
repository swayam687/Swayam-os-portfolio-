import { motion, AnimatePresence } from 'framer-motion';

export default function MinimizedTray({ windows, onRestore }) {
  return (
    <div className="min-tray" aria-hidden={windows.length === 0}>
      <AnimatePresence>
        {windows.map(w => {
          const label = w.data.title || w.data.label || 'Window';
          const icon = w.data.thumb || w.data.src;
          return (
            <motion.button
              key={w.key}
              className="min-chip"
              onClick={() => onRestore(w.key)}
              title={`Restore ${label}`}
              initial={{ opacity: 0, y: 20, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.8 }}
              transition={{ type: 'spring', stiffness: 400, damping: 30 }}
            >
              {icon ? (
                <img src={icon} alt="" />
              ) : (
                <span className="min-chip-fallback">
                  {label.slice(0, 1).toUpperCase()}
                </span>
              )}
              <span className="min-chip-label">{label}</span>
            </motion.button>
          );
        })}
      </AnimatePresence>
    </div>
  );
}