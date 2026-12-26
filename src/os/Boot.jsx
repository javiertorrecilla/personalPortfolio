import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { headerData } from '../data/headerData';
import { skillsData } from '../data/skillsData';
import { experienceData } from '../data/experienceData';
import { educationData } from '../data/educationData';
import { achievementData } from '../data/achievementData';
import { projectsData } from '../data/projectsData';

const STEPS = [
  'Inicializando núcleo del escritorio',
  `Montando perfil de ${headerData.name.split(' ')[0]}`,
  `Cargando ${skillsData.length} habilidades`,
  `Cargando ${experienceData.length} experiencia(s) profesional(es)`,
  `Cargando ${educationData.length} entradas de formación`,
  `Cargando ${achievementData.length} logros`,
  `Cargando ${projectsData.length} proyectos`,
  'Verificando entorno gráfico',
  'Escritorio listo',
];

export default function Boot({ onDone }) {
  const [step, setStep] = useState(0);
  const total = STEPS.length;

  useEffect(() => {
    if (step >= total) {
      const t = setTimeout(onDone, 700);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setStep((s) => s + 1), 260 + Math.random() * 320);
    return () => clearTimeout(t);
  }, [step, total, onDone]);

  const pct = Math.round((step / total) * 100);

  return (
    <motion.div className="boot" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
      <div className="boot-ring">
        <div className="boot-spin" />
        <svg viewBox="0 0 120 120">
          <circle className="ring-track" cx="60" cy="60" r="52" />
          <motion.circle
            className="ring-fill"
            cx="60" cy="60" r="52"
            pathLength={1}
            initial={{ pathLength: 0 }}
            animate={{ pathLength: step / total }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          />
        </svg>
        <div className="boot-pct">{pct}<small>%</small></div>
      </div>

      <div className="boot-log">
        {STEPS.slice(0, step).map((s, i) => (
          <motion.p key={i} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.2 }}>
            <span className="ok">[ OK ]</span> {s}
          </motion.p>
        ))}
        {step < total && (
          <p>
            <span className="pending">[ .. ]</span> {STEPS[step]}<span className="blink">▌</span>
          </p>
        )}
      </div>
    </motion.div>
  );
}
