import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FiWifi, FiBatteryCharging, FiPower } from 'react-icons/fi';
import { headerData } from '../data/headerData';
import { useClock } from './utils';

export default function Taskbar({ apps, wins, focusedId, onAppClick, onOpenApp, startOpen, setStartOpen, onLogout }) {
  const now = useClock();
  const time = now.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
  const date = now.toLocaleDateString('es-ES', { day: 'numeric', month: 'numeric', year: 'numeric' });

  return (
    <>
      <AnimatePresence>
        {startOpen && <StartMenu key="start" apps={apps} onOpen={onOpenApp} onLogout={onLogout} />}
      </AnimatePresence>

      <nav className="taskbar" onPointerDown={(e) => e.stopPropagation()}>
        <div className="tb-left">
          <button className={`start-btn${startOpen ? ' active' : ''}`} onClick={() => setStartOpen((o) => !o)} aria-label="Menú de inicio">
            <span className="start-logo"><i /><i /><i /><i /></span>
          </button>
        </div>

        <div className="tb-apps">
          {apps.map((app) => {
            const Icon = app.icon;
            const win = wins.find((w) => w.id === app.id);
            return (
              <button
                key={app.id}
                className={`tb-app${win ? ' open' : ''}${focusedId === app.id ? ' focused' : ''}`}
                title={app.label}
                onClick={() => { setStartOpen(false); onAppClick(app.id); }}
              >
                <span className="tb-icon" style={{ background: app.color }}><Icon /></span>
                {win && <span className="tb-dot" />}
              </button>
            );
          })}
        </div>

        <div className="tb-right">
          <FiWifi />
          <FiBatteryCharging />
          <div className="tb-clock">
            <span>{time}</span>
            <small>{date}</small>
          </div>
        </div>
      </nav>
    </>
  );
}

function StartMenu({ apps, onOpen, onLogout }) {
  const [q, setQ] = useState('');
  const list = apps.filter((a) => a.label.toLowerCase().includes(q.trim().toLowerCase()));

  return (
    <motion.div
      className="start-menu"
      initial={{ opacity: 0, y: 16, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 16, scale: 0.97 }}
      transition={{ duration: 0.18 }}
      onPointerDown={(e) => e.stopPropagation()}
    >
      <input className="start-search" placeholder="Buscar en el equipo" value={q} onChange={(e) => setQ(e.target.value)} autoFocus />
      <p className="start-label">Carpetas</p>
      <div className="start-grid">
        {list.map((app) => {
          const Icon = app.icon;
          return (
            <button key={app.id} onClick={() => onOpen(app.id)}>
              <span className="tb-icon" style={{ background: app.color }}><Icon /></span>
              {app.label}
            </button>
          );
        })}
      </div>
      <div className="start-foot">
        <img src={headerData.image} alt="" />
        <span>{headerData.name}</span>
        <button onClick={onLogout} title="Cerrar sesión" aria-label="Cerrar sesión"><FiPower /></button>
      </div>
    </motion.div>
  );
}
