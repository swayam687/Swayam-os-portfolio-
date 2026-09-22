import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function GalleryLightbox({ images = [], index = -1, onClose, onNavigate }) {
  const open = index >= 0 && index < images.length;

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') { e.stopPropagation(); onClose?.(); }
      if (e.key === 'ArrowRight') onNavigate?.((index + 1) % images.length);
      if (e.key === 'ArrowLeft') onNavigate?.((index - 1 + images.length) % images.length);
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [open, index, images.length, onClose, onNavigate]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="lightbox-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
        >
          {images.length > 1 && (
            <button
              className="lightbox-nav lightbox-nav--prev"
              onClick={(e) => { e.stopPropagation(); onNavigate?.((index - 1 + images.length) % images.length); }}
              aria-label="Previous"
            >‹</button>
          )}

          <motion.img
            key={index}
            src={images[index]}
            alt=""
            className="lightbox-img"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 320, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            draggable={false}
          />

          {images.length > 1 && (
            <button
              className="lightbox-nav lightbox-nav--next"
              onClick={(e) => { e.stopPropagation(); onNavigate?.((index + 1) % images.length); }}
              aria-label="Next"
            >›</button>
          )}

          <div className="lightbox-footer">
            {index + 1} / {images.length}
          </div>

          <button
            className="lightbox-close"
            onClick={(e) => { e.stopPropagation(); onClose?.(); }}
            aria-label="Close"
          >×</button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}