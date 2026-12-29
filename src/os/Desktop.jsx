import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { APPS, getApp } from './apps';
import Window from './Window';
import Taskbar from './Taskbar';
import { headerData } from '../data/headerData';
import { FiCheckCircle } from 'react-icons/fi';
import { isTouchLike, useClock } from './utils';

const WALLPAPERS = [
  'radial-gradient(120% 90% at 10% 0%, #1e3a8a 0%, #0b1020 55%, #05070d 100%)',
  'radial-gradient(100% 80% at 80% 20%, #4c1d95 0%, #111827 55%, #05070d 100%)',
  'linear-gradient(160deg, #0f766e 0%, #0b1220 60%, #05070d 100%)',
  'linear-gradient(200deg, #7c2d12 0%, #1c1917 55%, #05070d 100%)',
];

export default function Desktop() {
  const [wins, setWins] = useState([{ id: 'about', z: 11, minimized: false, maximized: false, offset: 0 }]);
  const zRef = useRef(11);
  const [wallpaper, setWallpaper] = useState(0);
  const [selected, setSelected] = useState(null);
  const [menu, setMenu] = useState(null);
  const [startOpen, setStartOpen] = useState(false);
  const desktopRef = useRef(null);
  const [toast, setToast] = useState(true);
  const now = useClock();

  useEffect(() => {
    const t = setTimeout(() => setToast(false), 4500);
    return () => clearTimeout(t);
  }, []);

  const patch = (id, fn) =>
    setWins((prev) => prev.map((w) => (w.id === id ? { ...w, ...fn(w) } : w)));

  const focusWin = (id) => patch(id, () => ({ minimized: false, z: ++zRef.current }));
  const minimizeWin = (id) => patch(id, () => ({ minimized: true }));
  const toggleMax = (id) => patch(id, (w) => ({ maximized: !w.maximized, z: ++zRef.current }));
  const closeWin = (id) => setWins((prev) => prev.filter((w) => w.id !== id));

  const openApp = (id) => {
    setStartOpen(false);
    setMenu(null);
    setWins((prev) =>
      prev.some((w) => w.id === id)
        ? prev.map((w) => (w.id === id ? { ...w, minimized: false, z: ++zRef.current } : w))
        : [...prev, { id, z: ++zRef.current, minimized: false, maximized: false, offset: prev.length % 6 }],
    );
  };

  const visible = wins.filter((w) => !w.minimized);
  const focusedId = visible.length ? visible.reduce((a, b) => (a.z > b.z ? a : b)).id : null;

  const onTaskbarClick = (id) => {
    const w = wins.find((x) => x.id === id);
    if (!w || w.minimized) return openApp(id);
    if (focusedId === id) return minimizeWin(id);
    focusWin(id);
  };

  const closeOverlays = () => {
    setMenu(null);
    setStartOpen(false);
    setSelected(null);
  };

  const onContextMenu = (e) => {
    if (e.target.closest('.window, .taskbar')) return;
    e.preventDefault();
    setMenu({
      x: Math.min(e.clientX, window.innerWidth - 230),
      y: Math.min(e.clientY, window.innerHeight - 150),
    });
  };

  return (
    <div
      className="screen desktop"
      ref={desktopRef}
      onPointerDown={(e) => { if (!e.target.closest('.taskbar, .start-menu, .ctx')) closeOverlays(); }}
      onContextMenu={onContextMenu}
    >
      <AnimatePresence>
        <motion.div
          key={wallpaper}
          className="wallpaper"
          style={{ background: WALLPAPERS[wallpaper] }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
        />
      </AnimatePresence>

      <div className="desktop-icons">
        {APPS.map((app) => (
          <DesktopIcon
            key={app.id}
            app={app}
            selected={selected === app.id}
            onSelect={() => setSelected(app.id)}
            onOpen={() => openApp(app.id)}
          />
        ))}
      </div>

      <div className="widget-clock">
        <span>{now.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })}</span>
        <small>{now.toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' })}</small>
      </div>

      <AnimatePresence>
        {toast && (
          <motion.div
            key="toast"
            className="toast-anchor"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 40 }}
            transition={{ duration: 0.35 }}
          >
            <div className="toast">
              <FiCheckCircle />
              <div>
                <strong>Sesión iniciada</strong>
                <small>Bienvenido/a, {headerData.name.split(' ')[0]}</small>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {wins.map((w) => {
        const app = getApp(w.id);
        const Content = app.component;
        return (
          <Window
            key={w.id}
            app={app}
            win={w}
            focused={w.id === focusedId}
            constraintsRef={desktopRef}
            onFocus={() => focusWin(w.id)}
            onClose={() => closeWin(w.id)}
            onMinimize={() => minimizeWin(w.id)}
            onToggleMax={() => toggleMax(w.id)}
          >
            <Content openApp={openApp} />
          </Window>
        );
      })}

      {menu && (
        <div className="ctx" style={{ left: menu.x, top: menu.y }} onPointerDown={(e) => e.stopPropagation()}>
          <button onClick={() => { setWallpaper((i) => (i + 1) % WALLPAPERS.length); setMenu(null); }}>
            Cambiar fondo de pantalla
          </button>
          <button onClick={() => openApp('terminal')}>Abrir terminal</button>
          <button onClick={() => openApp('resume')}>Abrir currículum</button>
        </div>
      )}

      <Taskbar
        apps={APPS}
        wins={wins}
        focusedId={focusedId}
        onAppClick={onTaskbarClick}
        onOpenApp={openApp}
        startOpen={startOpen}
        setStartOpen={setStartOpen}
        onLogout={() => window.location.reload()}
      />
    </div>
  );
}

function DesktopIcon({ app, selected, onSelect, onOpen }) {
  const Icon = app.icon;
  return (
    <button
      className={`desktop-icon${selected ? ' selected' : ''}`}
      onClick={(e) => { e.stopPropagation(); if (isTouchLike()) onOpen(); else onSelect(); }}
      onDoubleClick={(e) => { e.stopPropagation(); onOpen(); }}
    >
      <span className="di-tile" style={{ background: `linear-gradient(145deg, ${app.color}, ${app.color}cc)` }}>
        <Icon />
      </span>
      <span className="di-label">{app.label}</span>
    </button>
  );
}
