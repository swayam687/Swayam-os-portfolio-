import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PROJECTS, DOCK_APPS } from '../data.js';

export default function Spotlight({ open, onClose, onPickProject, onPickApp }) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIndex(0);
      const t = setTimeout(() => inputRef.current?.focus(), 40);
      return () => clearTimeout(t);
    }
  }, [open]);

  const allItems = useMemo(() => {
    const projects = PROJECTS.map(p => ({
      kind: 'project',
      id: `project-${p.id}`,
      data: p,
      label: p.title,
      sub: p.category || 'Project',
      thumb: p.thumb
    }));
    const apps = DOCK_APPS.filter(a => !a.divider).map(a => ({
      kind: 'app',
      id: `app-${a.id}`,
      data: a,
      label: a.label,
      sub: 'Application',
      thumb: a.src
    }));
    // Deduplicate apps with same id
    const seen = new Set();
    return [...projects, ...apps].filter(r => {
      if (seen.has(r.id)) return false;
      seen.add(r.id);
      return true;
    });
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allItems.slice(0, 8);
    return allItems
      .filter(r => {
        const hay = [
          r.label,
          r.sub,
          ...(r.data.stack || [])
        ].join(' ').toLowerCase();
        return hay.includes(q);
      })
      .slice(0, 8);
  }, [query, allItems]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex(i => Math.min(i + 1, Math.max(results.length - 1, 0)));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex(i => Math.max(i - 1, 0));
      } else if (e.key === 'Enter') {
        e.preventDefault();
        const pick = results[activeIndex];
        if (pick) {
          if (pick.kind === 'project') onPickProject(pick.data);
          else onPickApp(pick.data);
        }
      }
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [open, results, activeIndex, onClose, onPickProject, onPickApp]);

  useEffect(() => { setActiveIndex(0); }, [query]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="spotlight-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          onClick={onClose}
        >
          <motion.div
            className="spotlight"
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
          >
            <div className="spotlight-input-row">
              <span className="spotlight-search-icon" aria-hidden="true">🔍</span>
              <input
                ref={inputRef}
                className="spotlight-input"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search projects, apps…"
                spellCheck={false}
                autoComplete="off"
              />
              <span className="spotlight-hint">ESC</span>
            </div>

            <div className="spotlight-results">
              {results.length === 0 ? (
                <div className="spotlight-empty">No results</div>
              ) : results.map((r, i) => (
                <button
                  key={r.id}
                  className={`spotlight-row${i === activeIndex ? ' is-active' : ''}`}
                  onMouseEnter={() => setActiveIndex(i)}
                  onClick={() => {
                    if (r.kind === 'project') onPickProject(r.data);
                    else onPickApp(r.data);
                  }}
                >
                  <span className="spotlight-thumb">
                    {r.thumb ? <img src={r.thumb} alt="" /> : <span className="spotlight-thumb-fallback" />}
                  </span>
                  <span className="spotlight-text">
                    <span className="spotlight-label">{r.label}</span>
                    <span className="spotlight-sub">{r.sub}</span>
                  </span>
                  <span className="spotlight-kind">{r.kind === 'project' ? 'Project' : 'App'}</span>
                </button>
              ))}
            </div>

            <div className="spotlight-footer">
              <span><kbd>↑</kbd><kbd>↓</kbd> navigate</span>
              <span><kbd>↵</kbd> open</span>
              <span><kbd>esc</kbd> close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}