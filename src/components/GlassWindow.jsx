import { forwardRef, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

export function MacWindowControls({ onClose, onMinimize }) {
  return (
    <div className="traffic">
      <button
        className="traffic-dot traffic-dot--red"
        onClick={(e) => {
          e.stopPropagation();
          onClose?.();
        }}
        aria-label="Close"
      />
      <button
        className="traffic-dot traffic-dot--yellow"
        onClick={(e) => {
          e.stopPropagation();
          onMinimize?.();
        }}
        aria-label="Minimize"
      />
      <span className="traffic-dot traffic-dot--green" />
    </div>
  );
}

export function GlassCard({ children, style }) {
  return <div className="glass-card" style={style}>{children}</div>;
}

export function MacButton({ children, variant = 'primary', as: Tag = 'button', ...rest }) {
  const cls = `mac-btn mac-btn--${variant}`;
  return <Tag className={cls} {...rest}>{children}</Tag>;
}

const MIN_W = 360;
const MIN_H = 260;

const GlassWindow = forwardRef(function GlassWindow(
  {
    title,
    children,
    onClose,
    onFocus,
    onMinimize,
    origin,
    z = 10,
    isFocused = false,
    minimized = false,
    minimizeTarget = null,
    bodyClassName = '',
    offsetX = 0,
    offsetY = 0,
    size = null,
    onResize
  },
  ref
) {
  const vw = typeof window !== 'undefined' ? window.innerWidth : 1200;
  const vh = typeof window !== 'undefined' ? window.innerHeight : 800;

  const dx = origin ? origin.x - vw / 2 : 0;
  const dy = origin ? origin.y - vh / 2 : 0;

  const minDx = minimizeTarget ? minimizeTarget.x - vw / 2 : 0;
  const minDy = minimizeTarget ? minimizeTarget.y - vh / 2 : vh / 2 - 60;

  /* ---- Resize ---- */
  const [localSize, setLocalSize] = useState(size);
  const sizeRef = useRef(size);
  useEffect(() => { sizeRef.current = localSize; }, [localSize]);
  useEffect(() => { if (size) setLocalSize(size); }, [size]);

  const handleResizeStart = (e) => {
    e.stopPropagation();
    e.preventDefault();
    const winEl = e.currentTarget.closest('.glass-window');
    if (!winEl) return;
    const rect = winEl.getBoundingClientRect();
    const startX = e.clientX;
    const startY = e.clientY;
    const startW = rect.width;
    const startH = rect.height;
    document.body.classList.add('is-resizing');

    const onMove = (ev) => {
      const w = Math.max(MIN_W, Math.min(startW + (ev.clientX - startX), window.innerWidth - 40));
      const h = Math.max(MIN_H, Math.min(startH + (ev.clientY - startY), window.innerHeight - 40));
      const next = { width: w, height: h };
      sizeRef.current = next;
      setLocalSize(next);
    };
    const onUp = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      document.body.classList.remove('is-resizing');
      if (sizeRef.current) onResize?.(sizeRef.current);
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };

  const windowStyle = localSize
    ? { width: `${localSize.width}px`, height: `${localSize.height}px`, maxHeight: 'none' }
    : undefined;

  return (
    <div
      className="window-positioner"
      style={{
        zIndex: minimized ? 1 : z,
        transform: `translate(calc(-50% + ${offsetX}px), calc(-50% + ${offsetY}px))`
      }}
    >
      {/* Outer: open + minimize animation */}
      <motion.div
        initial={{ x: dx, y: dy, scale: 0.18, opacity: 0 }}
        animate={
          minimized
            ? { x: minDx, y: minDy, scale: 0.15, opacity: 0 }
            : { x: 0, y: 0, scale: 1, opacity: 1 }
        }
        exit={{ x: dx, y: dy, scale: 0.18, opacity: 0 }}
        transition={{
          type: 'spring',
          stiffness: 320,
          damping: 30,
          mass: 0.9,
          opacity: { duration: 0.22 }
        }}
        style={{ pointerEvents: minimized ? 'none' : 'auto' }}
      >
        {/* Inner: drag + visual */}
        <motion.div
          ref={ref}
          className={`glass-window${isFocused ? ' glass-window--focused' : ''}`}
          style={windowStyle}
          drag
          dragMomentum={false}
          dragElastic={0.04}
          onPointerDown={onFocus}
          whileDrag={{ cursor: 'grabbing' }}
        >
          <div className="gw-bar">
            <MacWindowControls onClose={onClose} onMinimize={onMinimize} />
            <div className="gw-title">{title}</div>
            <div className="gw-bar-spacer" />
          </div>
          <div className={`gw-body${bodyClassName ? ' ' + bodyClassName : ''}`}>
            {children}
          </div>
          <div
            className="resize-handle"
            onPointerDown={handleResizeStart}
            aria-label="Resize window"
          />
        </motion.div>
      </motion.div>
    </div>
  );
});

export default GlassWindow;