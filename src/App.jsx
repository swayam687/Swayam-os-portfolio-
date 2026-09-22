import { useState, useCallback, useRef, useEffect, createContext, useContext } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PROJECTS, WALLPAPERS } from './data.js';
import Dock from './components/Dock.jsx';
import ProjectNode from './components/ProjectNode.jsx';
import ProjectWindow from './components/ProjectWindow.jsx';
import AppWindow from './components/AppWindow.jsx';
import CursorEffect from './components/CursorEffect.jsx';
import Spotlight from './components/Spotlight.jsx';
import MinimizedTray from './components/MinimizedTray.jsx';
import IntroScreen from './components/IntroScreen.jsx';
import ContextMenu from './components/ContextMenu.jsx';

export const ThemeContext = createContext({ theme: 'dark', setTheme: () => {} });
export const useTheme = () => useContext(ThemeContext);

const WALLPAPER_KEY = 'swayam-wallpaper-id';
const Z_START = 10;
const Z_MAX = 4000;

export default function App() {
  const [windows, setWindows] = useState([]);
  const zRef = useRef(Z_START);
  const cascadeRef = useRef(0);
  const nodesRef = useRef(null);

  const [theme, setTheme] = useState('dark');
  const [spotlightOpen, setSpotlightOpen] = useState(false);
  const [entered, setEntered] = useState(false);

  const [contextMenu, setContextMenu] = useState(null);
  const [sortKey, setSortKey] = useState(0);
  const [wallpaperId, setWallpaperId] = useState(() => {
    try {
      const saved = localStorage.getItem(WALLPAPER_KEY);
      if (saved && WALLPAPERS.some(w => w.id === saved)) return saved;
    } catch {}
    return WALLPAPERS[0].id;
  });

  const wallpaper =
    WALLPAPERS.find(w => w.id === wallpaperId) || WALLPAPERS[0];

  useEffect(() => {
    try { localStorage.setItem(WALLPAPER_KEY, wallpaperId); } catch {}
  }, [wallpaperId]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  /* ---- Cascade offset (pure side effect, called outside setState) ---- */
  const nextOffset = () => {
    const idx = cascadeRef.current % 5;
    cascadeRef.current += 1;
    return { offsetX: idx * 28 - 56, offsetY: idx * 28 - 56 };
  };

  /* ---- Keep z values below the dock/clock layer ---- */
  useEffect(() => {
    if (windows.length === 0) return;
    const maxZ = windows.reduce((m, w) => Math.max(m, w.z), 0);
    if (maxZ <= Z_MAX) return;
    const sorted = [...windows].sort((a, b) => a.z - b.z);
    const renormalized = sorted.map((w, i) => ({ ...w, z: Z_START + i }));
    zRef.current = Z_START + renormalized.length;
    setWindows(renormalized);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [windows]);

  const openProject = useCallback((project, origin) => {
    const key = `project-${project.id}`;
    const z = ++zRef.current;
    const { offsetX, offsetY } = nextOffset();
    setWindows(prev => {
      const existing = prev.find(w => w.key === key);
      if (existing) {
        return prev.map(w => (w.key === key ? { ...w, z, minimized: false } : w));
      }
      return [...prev, {
        key, type: 'project', data: project, origin, z, offsetX, offsetY,
        minimized: false, size: null
      }];
    });
  }, []);

  const openApp = useCallback((app, origin) => {
    const key = `app-${app.id}`;
    const z = ++zRef.current;
    const { offsetX, offsetY } = nextOffset();
    setWindows(prev => {
      const existing = prev.find(w => w.key === key);
      if (existing) {
        return prev.map(w => (w.key === key ? { ...w, z, minimized: false } : w));
      }
      return [...prev, {
        key, type: 'app', data: app, origin, z, offsetX, offsetY,
        minimized: false, size: null
      }];
    });
  }, []);

  const closeWindow = useCallback((key) => {
    setWindows(prev => prev.filter(w => w.key !== key));
  }, []);

  const focusWindow = useCallback((key) => {
    zRef.current += 1;
    const z = zRef.current;
    setWindows(prev => prev.map(w => (w.key === key ? { ...w, z } : w)));
  }, []);

  const minimizeWindow = useCallback((key) => {
    setWindows(prev => {
      const w = prev.find(x => x.key === key);
      if (!w || w.minimized) return prev;
      let target = null;
      if (w.type === 'app') {
        const el = document.querySelector(`[data-dock-id="${w.data.id}"]`);
        if (el) {
          const r = el.getBoundingClientRect();
          target = { x: r.left + r.width / 2, y: r.top + r.height / 2 };
        }
      }
      if (!target) {
        target = { x: window.innerWidth / 2, y: window.innerHeight - 60 };
      }
      return prev.map(x => (x.key === key ? { ...x, minimized: true, minimizeTarget: target } : x));
    });
  }, []);

  const restoreWindow = useCallback((key) => {
    zRef.current += 1;
    const z = zRef.current;
    setWindows(prev => prev.map(w => (w.key === key ? { ...w, minimized: false, z } : w)));
  }, []);

  const updateWindowSize = useCallback((key, size) => {
    setWindows(prev => prev.map(w => (w.key === key ? { ...w, size } : w)));
  }, []);

  useEffect(() => {
    const onCtx = (e) => {
      if (!entered) return;
      const target = e.target;
      if (!(target instanceof Element)) return;
      if (!target.closest('.clock')) return;
      e.preventDefault();
      e.stopPropagation();
      setContextMenu({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('contextmenu', onCtx);
    return () => window.removeEventListener('contextmenu', onCtx);
  }, [entered]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key !== 'Escape' || spotlightOpen || contextMenu || !entered) return;
      setWindows(prev => {
        const visible = prev.filter(w => !w.minimized);
        if (visible.length === 0) return prev;
        const top = visible.reduce((a, b) => (a.z > b.z ? a : b));
        return prev.filter(w => w.key !== top.key);
      });
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [spotlightOpen, contextMenu, entered]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (!entered) return;
      const isMac = navigator.platform.toUpperCase().includes('MAC');
      const mod = isMac ? e.metaKey : e.ctrlKey;
      if (mod && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSpotlightOpen(o => !o);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [entered]);

  const contextItems = [
    {
      id: 'wallpaper',
      label: 'Change wallpaper',
      icon: '🖼',
      submenu: WALLPAPERS.map(wp => ({
        id: wp.id,
        label: wp.label,
        preview: wp.src,
        checked: wallpaperId === wp.id,
        action: () => setWallpaperId(wp.id)
      }))
    },
    {
      id: 'sort',
      label: 'Sort nodes',
      icon: '⇅',
      action: () => setSortKey(k => k + 1)
    },
    {
      id: 'theme',
      label: theme === 'dark' ? 'Toggle theme (→ light)' : 'Toggle theme (→ dark)',
      icon: '◐',
      action: () => setTheme(t => (t === 'dark' ? 'light' : 'dark'))
    },
    { divider: true },
    {
      id: 'aboutmac',
      label: 'About This Mac',
      icon: '⌘',
      action: () => {
        openApp(
          { id: 'aboutmac', label: 'About This Mac' },
          { x: window.innerWidth / 2, y: window.innerHeight / 2 }
        );
      }
    }
  ];

  const topZ = windows.filter(w => !w.minimized).reduce((m, w) => Math.max(m, w.z), -1);
  const anyVisible = windows.some(w => !w.minimized);
  const minimizedApps = windows.filter(w => w.type === 'app' && w.minimized).map(w => w.data.id);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <div className="desktop">
        <motion.div
          className="bg"
          initial={false}
          animate={{
            filter: anyVisible
              ? 'blur(22px) brightness(0.78) saturate(1.05)'
              : 'blur(0px) brightness(1) saturate(1)'
          }}
          transition={{ duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
        >
          <img src={wallpaper.src} alt="" draggable={false} />
          <div className="bg-dim" />
        </motion.div>

        <main className="nodes" ref={nodesRef}>
          {PROJECTS.map((p) => (
            <ProjectNode
              key={`${sortKey}-${p.id}`}
              project={p}
              onOpen={openProject}
              dragConstraints={nodesRef}
              skipIntro={sortKey > 0}
            />
          ))}
        </main>

        <Clock />

        <Dock onOpen={openApp} minimizedApps={minimizedApps} />

        <AnimatePresence>
          {windows.map(w => {
            const common = {
              key: w.key,
              origin: w.origin,
              z: w.z,
              offsetX: w.offsetX,
              offsetY: w.offsetY,
              isFocused: !w.minimized && w.z === topZ,
              minimized: w.minimized,
              minimizeTarget: w.minimizeTarget,
              size: w.size,
              onResize: (size) => updateWindowSize(w.key, size),
              onClose: () => closeWindow(w.key),
              onFocus: () => focusWindow(w.key),
              onMinimize: () => minimizeWindow(w.key)
            };
            if (w.type === 'project') {
              return <ProjectWindow {...common} project={w.data} />;
            }
            return <AppWindow {...common} app={w.data} />;
          })}
        </AnimatePresence>

        <MinimizedTray
          windows={windows.filter(w => w.minimized)}
          onRestore={restoreWindow}
        />

        <Spotlight
          open={spotlightOpen && entered}
          onClose={() => setSpotlightOpen(false)}
          onPickProject={(p) => {
            openProject(p, { x: window.innerWidth / 2, y: window.innerHeight / 2 });
            setSpotlightOpen(false);
          }}
          onPickApp={(a) => {
            openApp(a, { x: window.innerWidth / 2, y: window.innerHeight / 2 });
            setSpotlightOpen(false);
          }}
        />

        <CursorEffect />

        <AnimatePresence>
          {contextMenu && (
            <ContextMenu
              x={contextMenu.x}
              y={contextMenu.y}
              items={contextItems}
              onClose={() => setContextMenu(null)}
            />
          )}
        </AnimatePresence>

        <AnimatePresence>
          {!entered && (
            <IntroScreen onEnter={() => setEntered(true)} />
          )}
        </AnimatePresence>
      </div>
    </ThemeContext.Provider>
  );
}

function Clock() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 15_000);
    return () => clearInterval(id);
  }, []);

  const dateStr = now.toLocaleDateString(undefined, {
    weekday: 'short',
    day: 'numeric',
    month: 'short'
  });
  const timeStr = now.toLocaleTimeString(undefined, {
    hour: 'numeric',
    minute: '2-digit'
  });

  return (
    <div
      className="clock"
      title="Right-click for options"
      role="button"
      tabIndex={0}
    >
      <span className="clock-date">{dateStr}</span>
      <span className="clock-time">{timeStr}</span>
    </div>
  );
}