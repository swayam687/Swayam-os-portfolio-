import { useRef, useState } from 'react';
import { motion } from 'framer-motion';

/* Deterministic gradient fallback for placeholder projects */
function hashGradient(seed) {
  const palettes = [
    ['#1f3b2c', '#0a1a12'],
    ['#2d3a4a', '#0f1720'],
    ['#3a2d4a', '#150f20'],
    ['#4a3a2d', '#20170f'],
    ['#2d4a3a', '#0f2015'],
    ['#4a2d3a', '#200f18'],
    ['#2a3d4a', '#0f1a20'],
    ['#3a4a2d', '#1a2010'],
    ['#4a2d4a', '#200f20']
  ];
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) | 0;
  return palettes[Math.abs(h) % palettes.length];
}

const BASE = 60;

export default function ProjectNode({ project, onOpen, dragConstraints, skipIntro = false }) {
  const [g1, g2] = hashGradient(project.id);
  const [ratio, setRatio] = useState(1);
  const dragState = useRef({ dragging: false, justDragged: false });

  const handleImageLoad = (e) => {
    const img = e.currentTarget;
    if (img.naturalWidth && img.naturalHeight) {
      setRatio(img.naturalWidth / img.naturalHeight);
    }
  };

  const handleDragStart = () => {
    dragState.current.dragging = true;
    dragState.current.justDragged = false;
  };

  const handleDragEnd = () => {
    dragState.current.dragging = false;
    dragState.current.justDragged = true;
    setTimeout(() => { dragState.current.justDragged = false; }, 150);
  };

  const handleDoubleClick = (e) => {
    if (dragState.current.dragging || dragState.current.justDragged) {
      e.preventDefault();
      e.stopPropagation();
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    onOpen(project, {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2
    });
  };

  const isTall = ratio < 1;
  const thumbStyle = isTall
    ? { width: `${BASE}px`, aspectRatio: String(ratio) }
    : { height: `${BASE}px`, aspectRatio: String(ratio) };

  return (
    <div
      className="node-wrapper"
      style={{ left: `${project.x}%`, top: `${project.y}%` }}
    >
      <motion.button
        className="node"
        drag
        dragMomentum={false}
        dragElastic={0.12}
        dragConstraints={dragConstraints || undefined}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
        onDoubleClick={handleDoubleClick}
        title="Double-click to open · drag to move · right-click the clock (top-right) for options"
        initial={skipIntro ? false : { opacity: 0, scale: 0.75, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
        whileHover={{ scale: 1.12 }}
        whileTap={{ scale: 0.97 }}
        whileDrag={{ scale: 1.10, zIndex: 100, cursor: 'grabbing' }}
        style={{ touchAction: 'none' }}
      >
        <div className="node-thumb-wrap">
          {project.thumb ? (
            <img
              className="node-thumb"
              src={project.thumb}
              alt=""
              style={thumbStyle}
              onLoad={handleImageLoad}
              onError={(e) => {
                const img = e.currentTarget;
                img.style.background = `linear-gradient(140deg, ${g1}, ${g2})`;
                img.removeAttribute('src');
              }}
              draggable={false}
            />
          ) : (
            <div
              className="node-thumb"
              style={{
                ...thumbStyle,
                background: `linear-gradient(140deg, ${g1}, ${g2})`
              }}
            />
          )}
        </div>

        <span className="node-label">{project.label}</span>
      </motion.button>
    </div>
  );
}