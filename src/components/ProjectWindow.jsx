import { useState } from 'react';
import { motion } from 'framer-motion';
import GlassWindow, { GlassCard, MacButton } from './GlassWindow.jsx';
import GalleryLightbox from './GalleryLightbox.jsx';
import { LINKS } from '../data.js';

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08, delayChildren: 0.15 } }
};

const item = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.35, ease: [0.2, 0.8, 0.2, 1] } }
};

export default function ProjectWindow({
  project,
  origin, z, isFocused,
  minimized, minimizeTarget, size,
  onResize,
  onClose, onFocus, onMinimize,
  offsetX = 0, offsetY = 0
}) {
  const gallery = project.gallery || [];
  const hasGallery = gallery.length > 0;
  const [lightboxIndex, setLightboxIndex] = useState(-1);

  return (
    <>
      <GlassWindow
        title={`Information about: ${project.title}`}
        origin={origin}
        z={z}
        isFocused={isFocused}
        minimized={minimized}
        minimizeTarget={minimizeTarget}
        size={size}
        onResize={onResize}
        onClose={onClose}
        onFocus={onFocus}
        onMinimize={onMinimize}
        bodyClassName={hasGallery ? 'has-gallery' : ''}
        offsetX={offsetX}
        offsetY={offsetY}
      >
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          style={{ display: 'flex', flexDirection: 'column', gap: 16 }}
        >
          <motion.div variants={item} className="pw-head">
            {project.thumb ? (
              <img className="pw-head-thumb" src={project.thumb} alt="" />
            ) : (
              <div className="pw-head-thumb" style={{ background: 'var(--thumb-bg)' }} />
            )}
            <div className="pw-head-text">
              <div className="pw-title">{project.title}</div>
              <div className="pw-cat">{project.category}</div>
            </div>
          </motion.div>

          <motion.div variants={item}>
            <GlassCard>
              <p className="pw-desc">{project.description}</p>
            </GlassCard>
          </motion.div>

          {project.stack && project.stack.length > 0 && (
            <motion.div variants={item}>
              <div className="pw-chips">
                {project.stack.map((s) => (
                  <span key={s} className="pw-chip">{s}</span>
                ))}
              </div>
            </motion.div>
          )}

          <motion.div variants={item}>
            <div className="pw-section-title">Details</div>
            <p className="pw-details">
              <b>Type:</b> {project.type || '—'}<br />
              <b>Year:</b> {project.year || '—'}<br />
              <b>Role:</b> {project.role || '—'}
            </p>
          </motion.div>

          {hasGallery && (
            <motion.div variants={item}>
              <div className="pw-section-title">
                Preview · {gallery.length} photo{gallery.length !== 1 ? 's' : ''}
              </div>
              <div className="pw-gallery">
                {gallery.map((src, i) => (
                  <figure
                    key={i}
                    className="pw-gallery-slide"
                    onClick={() => setLightboxIndex(i)}
                    title="Click to zoom"
                  >
                    <img src={src} alt="" />
                  </figure>
                ))}
              </div>
            </motion.div>
          )}

          <motion.div variants={item} className="pw-actions">
            {project.live && (
              <MacButton
                as="a"
                variant="primary"
                href={project.live}
                target="_blank"
                rel="noopener"
              >
                Live
              </MacButton>
            )}
            <MacButton
              as="a"
              variant="ghost"
              href={LINKS.github}
              target="_blank"
              rel="noopener"
            >
              View on GitHub
            </MacButton>
          </motion.div>
        </motion.div>
      </GlassWindow>

      <GalleryLightbox
        images={gallery}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(-1)}
        onNavigate={setLightboxIndex}
      />
    </>
  );
}