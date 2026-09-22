import { motion } from 'framer-motion';

export default function Modal({ open, onClose, title, children }) {
  if (!open) return null;

  return (
    <motion.div
      className="modal-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      onClick={onClose}
    >
      <motion.div
        className="modal"
        onClick={(e) => e.stopPropagation()}
        initial={{ scale: 0.92, y: 20, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.92, y: 20, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 28 }}
      >
        <div className="gw-bar" style={{ padding: '0 16px' }}>
          <div className="traffic">
            <button
              className="traffic-dot traffic-dot--red"
              onClick={(e) => {
                e.stopPropagation();
                onClose?.();
              }}
              aria-label="Close"
            />
            <span className="traffic-dot traffic-dot--yellow" />
            <span className="traffic-dot traffic-dot--green" />
          </div>
          <div className="gw-title">{title}</div>
          <div className="gw-bar-spacer" />
        </div>
        <div className="modal-body">{children}</div>
      </motion.div>
    </motion.div>
  );
}