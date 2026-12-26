import { motion, useDragControls } from 'framer-motion';
import { FiX, FiMinus, FiMaximize2, FiMinimize2 } from 'react-icons/fi';
import { isMobile } from './utils';

export default function Window({
  app, win, focused, constraintsRef,
  onFocus, onClose, onMinimize, onToggleMax, children,
}) {
  const controls = useDragControls();
  const canDrag = !win.maximized && !isMobile();
  const Icon = app.icon;

  return (
    <motion.section
      className={`window${focused ? ' focused' : ''}${win.maximized ? ' maximized' : ''}`}
      style={{
        zIndex: win.z,
        left: 120 + win.offset * 34,
        top: 60 + win.offset * 30,
        '--w': `${app.width || 720}px`,
        '--h': `${app.height || 520}px`,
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
