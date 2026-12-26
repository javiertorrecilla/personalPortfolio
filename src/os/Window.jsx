import { motion, useDragControls } from 'framer-motion';
import { FiX, FiMinus, FiMaximize2, FiMinimize2 } from 'react-icons/fi';
import { isMobile, useViewport } from './utils';

export default function Window({
  app, win, focused, constraintsRef,
  onFocus, onClose, onMinimize, onToggleMax, children,
}) {
  const controls = useDragControls();
  const vp = useViewport();
  const w = Math.min(app.width || 720, vp.w * 0.94);
  const h = Math.min(app.height || 520, vp.h - 110);
  const left = Math.max(8, Math.min(120 + win.offset * 34, vp.w - w - 16));
  const top = Math.max(8, Math.min(60 + win.offset * 30, vp.h - h - 90));
  const canDrag = !win.maximized && !isMobile();
  const Icon = app.icon;

  return (
    <motion.section
      className={`window${focused ? ' focused' : ''}${win.maximized ? ' maximized' : ''}`}
      style={{
        zIndex: win.z,
        left,
        top,
        '--w': `${w}px`,
        '--h': `${h}px`,
        pointerEvents: win.minimized ? 'none' : 'auto',
      }}
      drag={canDrag}
      dragControls={controls}
      dragListener={false}
      dragMomentum={false}
      dragElastic={0}
      dragConstraints={constraintsRef}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={win.minimized ? { opacity: 0, scale: 0.4 } : { opacity: 1, scale: 1 }}
      transition={{ duration: 0.22, ease: 'easeOut' }}
      onPointerDown={onFocus}
    >
      <header
        className="win-head"
        onPointerDown={(e) => { if (canDrag) controls.start(e); }}
        onDoubleClick={onToggleMax}
      >
        <div className="win-title">
          <span className="win-ico" style={{ background: app.color }}><Icon /></span>
          {app.label}
        </div>
        <div className="win-controls" onPointerDown={(e) => e.stopPropagation()} onDoubleClick={(e) => e.stopPropagation()}>
          <button onClick={onMinimize} aria-label="Minimizar"><FiMinus /></button>
          <button onClick={onToggleMax} aria-label={win.maximized ? 'Restaurar' : 'Maximizar'}>
            {win.maximized ? <FiMinimize2 /> : <FiMaximize2 />}
          </button>
          <button className="close" onClick={onClose} aria-label="Cerrar"><FiX /></button>
        </div>
      </header>
      <div className="win-body">{children}</div>
    </motion.section>
  );
}
