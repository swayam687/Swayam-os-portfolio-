import { useState } from 'react';
import { motion } from 'framer-motion';
import GlassWindow, { GlassCard, MacButton } from './GlassWindow.jsx';
import GalleryLightbox from './GalleryLightbox.jsx';
import { LINKS, ABOUT, GALLERY_PHOTOS } from '../data.js';
import { useTheme } from '../App.jsx';

export default function AppWindow({
  app,
  origin, z, isFocused,
  minimized, minimizeTarget, size,
  onResize,
  onClose, onFocus, onMinimize,
  offsetX = 0, offsetY = 0
}) {
  const { theme, setTheme } = useTheme();
  const [lightboxIndex, setLightboxIndex] = useState(-1);

  const galleryImages = GALLERY_PHOTOS.map((p) => p.src);

  const renderContent = () => {
    switch (app.id) {
      case 'github':
        return (
          <AppCard
            iconSrc="/assets/dock/github.png"
            title="GitHub"
            subtitle="@swayam687"
            desc="Code lives here. Raincoat Catalogue, 9×9 Success Grid, and everything else I build."
            button={{ label: 'Open GitHub', href: LINKS.github }}
          />
        );

      case 'linkedin':
        return (
          <AppCard
            iconSrc="/assets/dock/linkedin.png"
            title="LinkedIn"
            subtitle={ABOUT.name}
            desc={`${ABOUT.tagline}. Open to internships in web or data.`}
            button={{ label: 'Connect', href: LINKS.linkedin }}
          />
        );

      case 'mail':
        return (
          <AppCard
            iconSrc="/assets/dock/mail.avif"
            title="Mail"
            subtitle={LINKS.email}
            desc="Best reached by email."
            button={{ label: 'Compose', href: `mailto:${LINKS.email}` }}
          />
        );

      case 'mail2':
        return (
          <AppCard
            iconSrc="/assets/dock/mail.avif"
            title="Mail"
            subtitle="pretend u didnt saw this"
            desc="My Retro profile - photos & memories (a snapchat repalcement for me)."
            button={{ label: 'Open Retro', href: 'https://retro.app/u/samishigh' }}
          />
        );

      case 'notes':
        return (
          <>
            <div className="pw-head">
              <img className="pw-head-thumb" src={ABOUT.photo} alt={ABOUT.name} />
              <div className="pw-head-text">
                <div className="pw-title">{ABOUT.name}</div>
                <div className="pw-cat">{ABOUT.tagline}</div>
              </div>
            </div>

            <GlassCard>
              <p className="pw-desc">{ABOUT.bio}</p>
            </GlassCard>

            <div className="pw-section-title">Toolbox</div>
            <div className="pw-chips">
              {ABOUT.skills.map((s) => (
                <span key={s} className="pw-chip">{s}</span>
              ))}
            </div>
          </>
        );

      case 'gallery':
        return (
          <>
            <div className="pw-head">
              <img className="pw-head-thumb" src="/assets/dock/gallery.avif" alt="" />
              <div className="pw-head-text">
                <div className="pw-title">Gallery</div>
                <div className="pw-cat">Lowkey documentation</div>
              </div>
            </div>

            {GALLERY_PHOTOS.length === 0 ? (
              <p className="pw-desc" style={{ opacity: 0.6 }}>
                No photos yet — add them in <b>src/data.js</b>.
              </p>
            ) : (
              <div className="app-gallery">
                {GALLERY_PHOTOS.map((photo, i) => {
                  const isWide = photo.span === 2;
                  const isSquare = photo.square === true;
                  const cls =
                    'app-gallery-tile' +
                    (isWide ? ' app-gallery-tile--wide' : '') +
                    (isSquare && !isWide ? ' app-gallery-tile--square' : '');
                  return (
                    <button
                      key={i}
                      type="button"
                      className={cls}
                      onClick={() => setLightboxIndex(i)}
                      title={photo.caption || 'Click to zoom'}
                      aria-label={photo.caption || `Photo ${i + 1}`}
                    >
                      <img
                        src={photo.src}
                        alt={photo.caption || ''}
                        loading="lazy"
                        draggable={false}
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                          e.currentTarget.parentElement.classList.add('is-broken');
                        }}
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </>
        );

      case 'instagram':
        return (
          <AppCard
            iconSrc="/assets/dock/instagram.avif"
            title="Instagram"
            subtitle="@swayam"
            desc="Off-screen stuff and personal shots."
            button={{ label: 'Open Instagram', href: LINKS.instagram }}
          />
        );

      case 'bin':
        return (
          <>
            <div className="pw-head">
              <img className="pw-head-thumb" src="/assets/dock/bin.avif" alt="" />
              <div className="pw-head-text">
                <div className="pw-title">Bin</div>
                <div className="pw-cat">It's not a bug, it's a feature</div>
              </div>
            </div>

            <p className="pw-desc" style={{ fontSize: 12, opacity: 0.55, fontStyle: 'italic' }}>
              (it's inside the bin for a reason)
            </p>

            <div className="pw-section-title" style={{ marginTop: 8 }}>Appearance</div>

            <div className="theme-toggle">
              <button
                className={`theme-option${theme === 'light' ? ' is-active' : ''}`}
                onClick={() => setTheme('light')}
              >
                <span className="theme-option-icon">🌙</span>
                <span>Dark</span>
              </button>
              <button
                className={`theme-option${theme === 'dark' ? ' is-active' : ''}`}
                onClick={() => setTheme('dark')}
              >
                <span className="theme-option-icon">☀️</span>
                <span>Light</span>
              </button>
            </div>

            <p className="pw-desc" style={{ fontSize: 11.5, opacity: 0.55, marginTop: 4 }}>
              Light keeps the desktop as it is. Dark flips the windows to white.
            </p>
          </>
        );

      case 'aboutmac':
        return (
          <>
            <div className="pw-head">
              <img className="pw-head-thumb" src={ABOUT.photo} alt="" />
              <div className="pw-head-text">
                <div className="pw-title">Swayam OS</div>
                <div className="pw-cat">A desktop portfolio you can explore</div>
              </div>
            </div>

            <GlassCard>
              <p className="pw-desc">
                <b>Chip:</b> React 18 + Vite 5<br />
                <b>Motion:</b> Framer Motion 11<br />
                <b>Styling:</b> Plain CSS, no Tailwind<br />
                <b>Font:</b> Inter (SF Pro fallback)<br />
                <b>Design:</b> macOS-inspired, hand-built<br />
                <b>Built by:</b> {ABOUT.name}
              </p>
            </GlassCard>

            <div className="pw-section-title">Shortcuts</div>
            <p className="pw-details">
              <b>⌘K / Ctrl+K</b> — Spotlight search<br />
              <b>Double-click node</b> — open project<br />
              <b>Right-click clock</b> — desktop menu<br />
              <b>Esc</b> — close top window
            </p>

            <p className="pw-desc" style={{ fontSize: 11.5, opacity: 0.55, marginTop: 8 }}>
              © 2025 {ABOUT.name}. All rights reserved.
            </p>
          </>
        );

      default:
        return null;
    }
  };

  return (
    <>
      <GlassWindow
        title={`Information about: ${app.label}`}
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
        offsetX={offsetX}
        offsetY={offsetY}
      >
        <motion.div
          initial="hidden"
          animate="show"
          variants={{
            hidden: { opacity: 0 },
            show: { opacity: 1, transition: { staggerChildren: 0.07, delayChildren: 0.12 } }
          }}
          style={{ display: 'flex', flexDirection: 'column', gap: 14 }}
        >
          {renderContent()}
        </motion.div>
      </GlassWindow>

      <GalleryLightbox
        images={galleryImages}
        index={app.id === 'gallery' ? lightboxIndex : -1}
        onClose={() => setLightboxIndex(-1)}
        onNavigate={setLightboxIndex}
      />
    </>
  );
}

function AppCard({ iconSrc, title, subtitle, desc, button }) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 12 },
        show: { opacity: 1, y: 0, transition: { duration: 0.35 } }
      }}
    >
      <div className="pw-head">
        <img className="pw-head-thumb" src={iconSrc} alt="" />
        <div className="pw-head-text">
          <div className="pw-title">{title}</div>
          {subtitle && <div className="pw-cat">{subtitle}</div>}
        </div>
      </div>

      {desc && (
        <div className="glass-card" style={{ marginTop: 14 }}>
          <p className="pw-desc">{desc}</p>
        </div>
      )}

      {button && (
        <div className="pw-actions" style={{ marginTop: 14 }}>
          <MacButton
            as="a"
            variant="primary"
            href={button.href}
            target="_blank"
            rel="noopener"
          >
            {button.label}
          </MacButton>
        </div>
      )}
    </motion.div>
  );
}