import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import './IntroScreen.css';

export default function IntroScreen({ onEnter }) {
  const [opening, setOpening] = useState(false);
  const enteredRef = useRef(false);

  const triggerEnter = () => {
    if (enteredRef.current) return;
    enteredRef.current = true;
    setOpening(true);
    // Let the folder-open animation play, then hand off to the OS
    setTimeout(() => onEnter(), 620);
  };

  useEffect(() => {
    const onWheel = (e) => {
      if (e.deltaY > 6 || e.deltaX > 6) {
        e.preventDefault();
        triggerEnter();
      }
    };
    const onKey = (e) => {
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown') {
        e.preventDefault();
        triggerEnter();
      }
    };
    let touchStartY = 0;
    const onTouchStart = (e) => { touchStartY = e.touches[0].clientY; };
    const onTouchMove = (e) => {
      const dy = touchStartY - e.touches[0].clientY;
      if (dy > 40) triggerEnter();
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('keydown', onKey);
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
    };
  }, []);

  return (
    <motion.div
      className={`intro${opening ? ' is-opening' : ''}`}
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.7, filter: 'blur(14px)' }}
      transition={{ duration: 0.75, ease: [0.2, 0.8, 0.2, 1] }}
    >
      {/* Abstract gradient backdrop */}
      <div className="intro-orb intro-orb--a" />
      <div className="intro-orb intro-orb--b" />
      <div className="intro-orb intro-orb--c" />
      <div className="intro-orb intro-orb--d" />
      <div className="intro-grain" />

      {/* Corner dot grids (like the reference image) */}
      <div className="intro-dots intro-dots--tl" />
      <div className="intro-dots intro-dots--tr" />
      <div className="intro-dots intro-dots--bl" />

      <div className="intro-year">© 2025</div>

      <motion.div
        className="intro-center"
        animate={opening ? { opacity: 0, y: -34, filter: 'blur(6px)' } : { opacity: 1, y: 0, filter: 'blur(0px)' }}
        transition={{ duration: 0.55, ease: [0.2, 0.8, 0.2, 1] }}
      >
        <div className="intro-kicker">WELCOME TO MY</div>
        <h1 className="intro-title">PORTFOLIO</h1>
        <div className="intro-name">Swayam Jain</div>
      </motion.div>

      {/* The folder you click / scroll into */}
      <motion.button
        type="button"
        className="intro-folder"
        onClick={triggerEnter}
        aria-label="Open swayam.os"
        animate={opening ? { scale: 1.35, opacity: 0, y: -10 } : { scale: 1, opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
        whileHover={opening ? undefined : { scale: 1.07, y: -5 }}
        whileTap={opening ? undefined : { scale: 0.96 }}
      >
        <span className="intro-folder-tab" />
        <span className="intro-folder-back" />

        <motion.span
          className="intro-folder-front"
          animate={opening ? { rotateX: -72, y: -4 } : { rotateX: 0, y: 0 }}
          transition={{ duration: 0.55, ease: [0.3, 0.9, 0.3, 1] }}
        >
          <span className="intro-folder-label">swayam.os</span>
        </motion.span>

        <motion.span
          className="intro-folder-glow"
          animate={opening ? { opacity: 1, scale: 2.2 } : { opacity: 0, scale: 0.5 }}
          transition={{ duration: 0.6 }}
        />
      </motion.button>

      <motion.div
        className="intro-hint"
        animate={opening ? { opacity: 0, y: 8 } : { opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <span className="intro-hint-arrow">↓</span>
        <span>scroll or click the folder to enter</span>
      </motion.div>

      <div className="intro-scrollbar">
        <motion.span
          className="intro-scrollbar-thumb"
          animate={{ y: [0, 44, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>
    </motion.div>
  );
}