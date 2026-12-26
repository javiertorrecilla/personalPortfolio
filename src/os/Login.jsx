import { useCallback, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';
import { headerData } from '../data/headerData';
import { useClock, useViewport } from './utils';

export default function Login({ onLogin }) {
  const [leaving, setLeaving] = useState(false);
  const now = useClock();
  const vp = useViewport();

  const submit = useCallback(() => {
    if (leaving) return;
    setLeaving(true);
    setTimeout(onLogin, 950);
  }, [leaving, onLogin]);

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Enter') submit(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [submit]);

  const corner = {
    x: -(vp.w / 2 - 90),
    y: vp.h / 2 - 90,
    scale: 0.26,
  };

  return (
    <div className="login">
      <motion.div className="login-bg" animate={{ opacity: leaving ? 0 : 1 }} transition={{ duration: 0.9 }} />
      <motion.div className="login-time" animate={{ opacity: leaving ? 0 : 1 }} transition={{ duration: 0.5 }}>
        <span>{now.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })}</span>
        <small>{now.toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' })}</small>
      </motion.div>

      <motion.div
        className="login-card"
        initial={{ opacity: 0, y: 30 }}
        animate={leaving ? { ...corner, opacity: 1 } : { x: 0, y: 0, scale: 1, opacity: 1 }}
        transition={{ duration: leaving ? 0.9 : 0.7, ease: [0.7, 0, 0.2, 1] }}
      >
        <img className="login-avatar" src={headerData.image} alt={headerData.name} />
        <h2>{headerData.name}</h2>
        <p>{headerData.title}</p>
        <button className="login-enter" onClick={submit} aria-label="Entrar">
          Entrar <FiArrowRight />
        </button>
        <span className="login-hint">Pulsa Enter para continuar</span>
      </motion.div>
    </div>
  );
}
