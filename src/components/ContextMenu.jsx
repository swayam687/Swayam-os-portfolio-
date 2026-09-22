import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './ContextMenu.css';

export default function ContextMenu({ x, y, items, onClose }) {
  const menuRef = useRef(null);
  const [openSubmenu, setOpenSubmenu] = useState(null);
  const [pos, setPos] = useState({ x, y });
  const [flipSub, setFlipSub] = useState(false);

  /* Keep menu inside the viewport */
  useEffect(() => {
    const el = menuRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pad = 8;
    let nx = x;
    let ny = y;
    if (x + rect.width > window.innerWidth - pad) {
      nx = Math.max(pad, window.innerWidth - rect.width - pad);
    }
    if (y + rect.height > window.innerHeight - pad) {
      ny = Math.max(pad, window.innerHeight - rect.height - pad);
    }
    setPos({ x: nx, y: ny });
    setFlipSub(x > window.innerWidth * 0.55);
  }, [x, y]);

  /* Close on outside click, Escape, blur, resize */
  useEffect(() => {
    const onDown = (e) => {
      if (e.button !== 0) return; // ignore right-click
      if (menuRef.current && !menuRef.current.contains(e.target)) onClose();
    };
    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        onClose();
      }
    };
    const onBlur = () => onClose();
    const onResize = () => onClose();

    window.addEventListener('pointerdown', onDown, true);
    window.addEventListener('keydown', onKey, true);
    window.addEventListener('blur', onBlur);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('pointerdown', onDown, true);
      window.removeEventListener('keydown', onKey, true);
      window.removeEventListener('blur', onBlur);
      window.removeEventListener('resize', onResize);
    };
  }, [onClose]);

  return (
    <motion.div
      ref={menuRef}
      className={`ctx-menu${flipSub ? ' flip' : ''}`}
      style={{ left: pos.x, top: pos.y }}
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.1, ease: [0.2, 0.8, 0.2, 1] }}
      onContextMenu={(e) => e.preventDefault()}
    >
      {items.map((item, i) => {
        if (item.divider) return <div key={`div-${i}`} className="ctx-divider" />;

        const hasSub = Array.isArray(item.submenu);
        const isSubOpen = hasSub && openSubmenu === item.id;

        return (
          <div
            key={item.id || i}
            className="ctx-item-wrap"
            onMouseEnter={() => hasSub && setOpenSubmenu(item.id)}
            onMouseLeave={() => hasSub && setOpenSubmenu(null)}
          >
            <button
              type="button"
              className="ctx-item"
              onClick={() => {
                if (hasSub) {
                  setOpenSubmenu(isSubOpen ? null : item.id);
                  return;
                }
                item.action?.();
                onClose();
              }}
            >
              {item.icon && <span className="ctx-icon">{item.icon}</span>}
              <span className="ctx-label">{item.label}</span>
              {item.checked && <span className="ctx-check">✓</span>}
              {hasSub && <span className="ctx-arrow">›</span>}
            </button>

            <AnimatePresence>
              {isSubOpen && (
                <motion.div
                  className="ctx-submenu"
                  initial={{ opacity: 0, x: flipSub ? 4 : -4 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: flipSub ? 4 : -4 }}
                  transition={{ duration: 0.1 }}
                >
                  {item.submenu.map((sub, j) => (
                    <button
                      key={sub.id || j}
                      type="button"
                      className="ctx-item"
                      onClick={() => {
                        sub.action?.();
                        onClose();
                      }}
                    >
                      {sub.preview ? (
                        <span
                          className="ctx-wp-thumb"
                          style={{ backgroundImage: `url(${sub.preview})` }}
                          aria-hidden="true"
                        />
                      ) : sub.icon ? (
                        <span className="ctx-icon">{sub.icon}</span>
                      ) : null}
                      <span className="ctx-label">{sub.label}</span>
                      {sub.checked && <span className="ctx-check">✓</span>}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </motion.div>
  );
}