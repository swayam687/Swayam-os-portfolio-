import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { DOCK_APPS } from '../data.js';

function buildFallbackSrc(src) {
  if (src.endsWith('.avif')) return src.replace(/\.avif$/, '.png');
  if (src.endsWith('.png'))  return src.replace(/\.png$/, '.avif');
  return null;
}

export default function Dock({ onOpen, minimizedApps = [] }) {
  return (
    <div className="dock">
      {DOCK_APPS.map((item, i) => {
        if (item.divider) return <div key={`sep-${i}`} className="dock-divider" />;
        return (
          <DockIcon
            key={item.id}
            app={item}
            onOpen={onOpen}
            minimized={minimizedApps.includes(item.id)}
          />
        );
      })}
    </div>
  );
}

function DockIcon({ app, onOpen, minimized }) {
  const [hover, setHover] = useState(false);
  const [src, setSrc] = useState(app.src);
  const [fallbackTried, setFallbackTried] = useState(false);
  const [broken, setBroken] = useState(false);

  const handleClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    onOpen(app, {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2
    });
  };

  const handleError = () => {
    if (!fallbackTried) {
      const next = buildFallbackSrc(app.src);
      setFallbackTried(true);
      if (next) { setSrc(next); return; }
    }
    setBroken(true);
  };

  return (
    <div
      className="dock-item"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <AnimatePresence>
        {hover && (
          <motion.div
            className="dock-tip"
            initial={{ opacity: 0, y: 6, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 4, x: '-50%' }}
            transition={{ duration: 0.15 }}
          >
            {app.label}
          </motion.div>
        )}
      </AnimatePresence>

      <button
        className="dock-icon"
        data-dock-id={app.id}
        onClick={handleClick}
        aria-label={app.label}
        style={{
          width: `${app.w || 41}px`,
          height: `${app.h || 40}px`
        }}
      >
        {!broken ? (
          <img
            src={src}
            alt={app.label}
            draggable={false}
            onError={handleError}
          />
        ) : (
          <span className="dock-icon-fallback" aria-hidden="true" />
        )}
      </button>

      {/* Minimized indicator dot */}
      <span className={`dock-indicator${minimized ? ' is-on' : ''}`} aria-hidden="true" />
    </div>
  );
}