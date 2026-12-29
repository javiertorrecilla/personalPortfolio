import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiMail, FiPhone, FiMapPin, FiGithub, FiLinkedin, FiExternalLink, FiDownload,
  FiSend, FiCopy, FiCheck, FiX, FiFolder, FiChevronLeft, FiChevronRight, FiBookOpen, FiCpu, FiAward, FiInfo, FiGlobe,
} from 'react-icons/fi';
import { aboutData } from '../data/aboutData';
import { contactsData } from '../data/contactsData';
import { socialsData } from '../data/socialsData';
import { headerData } from '../data/headerData';
import { skillsData } from '../data/skillsData';
import { experienceData } from '../data/experienceData';
import { educationData } from '../data/educationData';
import { achievementData } from '../data/achievementData';
import { projectsData } from '../data/projectsData';

const hashOf = (str) => {
  let h = 7;
  for (const ch of str) h = (Math.imul(h, 31) + ch.charCodeAt(0)) >>> 0;
  return h.toString(16).padStart(8, '0').slice(0, 7);
};

function useTypewriter(text, step = 2, speed = 14) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (n >= text.length) return;
    const t = setTimeout(() => setN((x) => Math.min(text.length, x + step)), speed);
    return () => clearTimeout(t);
  }, [n, text, step, speed]);
  return text.slice(0, n);
}

function Socials() {
  return (
    <div className="socials">
      <a href={socialsData.linkedIn} target="_blank" rel="noreferrer"><FiLinkedin /> LinkedIn</a>
      <a href={socialsData.github} target="_blank" rel="noreferrer"><FiGithub /> GitHub</a>
    </div>
  );
}

function PropRow({ icon: Icon, label, value, href }) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard?.writeText(value).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1400);
  };
  return (
    <div className="prop">
      <Icon />
      <div>
        <small>{label}</small>
        {href ? <a href={href}>{value}</a> : <span>{value}</span>}
      </div>
      <button onClick={copy} title="Copiar" aria-label={`Copiar ${label}`}>
        {copied ? <FiCheck /> : <FiCopy />}
      </button>
    </div>
  );
}

/* ---------- Sobre mí ---------- */
export function AboutApp() {
  const typed = useTypewriter(aboutData.description1);
  const done = typed.length === aboutData.description1.length;

  return (
    <div className="about">
      <aside className="about-side">
        <div className="avatar-wrap">
          <img src={headerData.image} alt={headerData.name} />
          <span className="live-dot" />
        </div>
        <h2>{headerData.name}</h2>
        <span className="chip">{headerData.title}</span>
        <div className="props">
          <PropRow icon={FiMail} label="Email" value={contactsData.email} href={`mailto:${contactsData.email}`} />
          <PropRow icon={FiPhone} label="Móvil" value={contactsData.phone} />
          <PropRow icon={FiMapPin} label="Ubicación" value={contactsData.address} />
        </div>
        <Socials />
      </aside>

      <section className="about-main">
        <div className="section-tag">// presentación</div>
        <p className="lead">
          {typed}
          {!done && <span className="caret" />}
        </p>
        {done && aboutData.description2 && (
          <motion.p className="body" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            {aboutData.description2}
          </motion.p>
        )}
        <div className="sys-dlg">
          <div className="sys-head">
            <span className="sys-ico"><FiInfo /></span>
            <span>Nota del sistema</span>
            <span className="sys-dots" aria-hidden="true"><i /><i /><i /></span>
          </div>
          <div className="sys-body">
            <p>{headerData.desciption}</p>
          </div>
          <div className="sys-foot">
            <span className="mono">origen: presentación.txt</span>
          </div>
        </div>
      </section>
    </div>
  );
}


/* ---------- Barras estilo explorador ---------- */
function AddressBar({ path, onBack }) {
  return (
    <div className="addr">
      <div className="addr-nav">
        <button onClick={onBack} disabled={!onBack} aria-label="Atrás"><FiChevronLeft /></button>
        <button disabled aria-label="Adelante"><FiChevronRight /></button>
      </div>
      <div className="addr-path">{path}</div>
    </div>
  );
}

function StatusBar({ left, right }) {
  return (
    <div className="statusbar">
      <span>{left}</span>
      {right && <span>{right}</span>}
    </div>
  );
}

/* ---------- Habilidades (gestor de paquetes) ---------- */
export function SkillsApp() {
  const [q, setQ] = useState('');
  const [asc, setAsc] = useState(true);
  const list = skillsData
    .filter((s) => s.name.toLowerCase().includes(q.trim().toLowerCase()))
    .sort((a, b) => (asc ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name)));

  return (
    <div className="pkg">
      <div className="pkg-bar">
        <span className="mono accent">$ pkg list --installed</span>
        <input placeholder="buscar paquete…" value={q} onChange={(e) => setQ(e.target.value)} />
        <button className="btn" onClick={() => setAsc((a) => !a)}>{asc ? 'A → Z' : 'Z → A'}</button>
        <span className="count">{list.length}/{skillsData.length}</span>
      </div>
      <ul className="pkg-list">
        <AnimatePresence initial={false}>
          {list.map((s, i) => (
            <motion.li
              key={s.name}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ delay: Math.min(i * 0.02, 0.4) }}
            >
              <img src={s.icon} alt="" />
              <div>
                <strong>{s.name}</strong>
                <small>{s.description}</small>
              </div>
              <span className="badge">instalado</span>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </div>
  );
}

/* ---------- Experiencia (git log) ---------- */
export function ExperienceApp() {
  return (
    <div className="scroll-pad">
      <div className="mono accent term-head">$ git log --oneline --graph</div>
      <ol className="gitlog">
        {experienceData.map((e, i) => (
          <motion.li
            key={i}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 + i * 0.12 }}
          >
            <span className="node" />
            <span className="hash mono">{hashOf(e.company + e.jobtitle)}</span>
            <div>
              <strong>{e.jobtitle}</strong>
              <span className="ref mono">(HEAD → {e.company})</span>
              <p>{e.startYear} – {e.endYear}</p>
            </div>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}

/* ---------- Formación (Programas y características) ---------- */
const kindOf = (c) => {
  if (/Máster/i.test(c)) return 'MÁSTER';
  if (/Grado/i.test(c)) return 'GRADO';
  if (/Bachillerato/i.test(c)) return 'BACHILLERATO';
  if (/Secundaria/i.test(c)) return 'ESO';
  return 'FORMACIÓN';
};

export function EducationApp() {
  const [sel, setSel] = useState(0);
  const cur = educationData[sel];

  return (
    <div className="fx">
      <AddressBar path="Panel de control\Programas\Programas y características" />
      <div className="prog-head">
        <span>Organizar</span>
        <span>Desinstalar o cambiar un programa</span>
        <span>Ver: Detalles</span>
      </div>
      <div className="scroll-y">
        <table className="prog-table">
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Editor</th>
              <th>Instalado</th>
              <th>Hasta</th>
            </tr>
          </thead>
          <tbody>
            {educationData.map((e, i) => (
              <motion.tr
                key={i}
                className={i === sel ? 'sel' : ''}
                onClick={() => setSel(i)}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.06 * i }}
              >
                <td>
                  <span className="prog-name">
                    <FiBookOpen />
                    <span>{e.course}</span>
                  </span>
                </td>
                <td>{e.institution}</td>
                <td className="mono">{e.startYear}</td>
                <td className="mono">{e.endYear}</td>
              </motion.tr>
            ))}
          </tbody>
        </table>

        <motion.div
          key={sel}
          className="prog-info"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
        >
          <div className="prog-icon"><FiCpu /></div>
          <div>
            <small>Programa seleccionado</small>
            <strong>{cur.course}</strong>
            <span>{cur.institution} · {kindOf(cur.course)} · {cur.startYear}–{cur.endYear}</span>
          </div>
        </motion.div>
      </div>
      <StatusBar left={`${educationData.length} programas instalados`} right={kindOf(cur.course)} />
    </div>
  );
}

/* ---------- Logros (carpetas agrupadas) ---------- */
function buildGroups() {
  const map = new Map();
  achievementData.forEach((a) => {
    if (!map.has(a.image)) map.set(a.image, []);
    map.get(a.image).push(a);
  });
  return [...map.values()].map((items) => {
    const isFolder = items.length > 1;
    const allUptech = items.every((i) => /UpTech/i.test(i.title));
    return {
      isFolder,
      name: isFolder ? (allUptech ? 'Cursos UpTech' : items[0].category) : items[0].title,
      items,
      image: items[0].image,
      alt: items[0].alt,
    };
  });
}

const GROUPS = buildGroups();

export function AchievementsApp() {
  const [folder, setFolder] = useState(null);
  const [open, setOpen] = useState(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === 'Escape') setOpen(null); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);
  const current = folder === null ? null : GROUPS[folder];
  const shown = current ? current.items : null;

  return (
    <div className="fx">
      <AddressBar
        path={current ? `C:\\Javier\\Logros\\${current.name}` : 'C:\\Javier\\Logros'}
        onBack={current ? () => setFolder(null) : null}
      />
      <div className="scroll-y">
        <div className="ach-grid">
          {!current &&
            GROUPS.map((g, i) => (
              <motion.button
                key={i}
                className="ach-tile"
                onClick={() => (g.isFolder ? setFolder(i) : setOpen(g.items[0]))}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
              >
                <span className={`ach-ico${g.isFolder ? ' ach-folder' : ''}`}>
                  {g.isFolder ? <FiFolder /> : <img src={g.image} alt={g.alt} />}
                  {g.isFolder && <span className="ach-count">{g.items.length}</span>}
                </span>
                <strong>{g.name}</strong>
                <small>{g.isFolder ? 'Carpeta' : g.items[0].date}</small>
              </motion.button>
            ))}

          {shown &&
            shown.map((a, i) => (
              <motion.button
                key={a.title}
                className="ach-tile"
                onClick={() => setOpen(a)}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
              >
                <span className="ach-ico"><img src={a.image} alt={a.alt} /></span>
                <strong>{a.title}</strong>
                <small>{a.date}</small>
              </motion.button>
            ))}
        </div>
      </div>
      <StatusBar
        left={`${current ? shown.length : GROUPS.length} elementos`}
        right={open ? open.title : null}
      />

      <AnimatePresence>
        {open && (
          <motion.div className="lightbox" onClick={() => setOpen(null)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.div
              className="lb-card"
              onClick={(e) => e.stopPropagation()}
              initial={{ scale: 0.92, y: 12 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.92 }}
              transition={{ duration: 0.2 }}
            >
              <div className="dlg-head">
                <span className="dlg-title"><FiAward /> {open.title}</span>
                <button className="dlg-x" onClick={() => setOpen(null)} aria-label="Cerrar"><FiX /></button>
              </div>
              <img src={open.image} alt={open.alt} />
              <div className="lb-info">
                <span className="meta mono">{open.category} · {open.date}</span>
                <p>{open.description}</p>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ---------- Proyectos (explorador de archivos) ---------- */
export function ProjectsApp() {
  const cats = ['Todos', ...new Set(projectsData.map((p) => p.category))];
  const [cat, setCat] = useState('Todos');
  const [sel, setSel] = useState(0);
  const list = projectsData.filter((p) => cat === 'Todos' || p.category === cat);
  const idx = Math.min(sel, list.length - 1);
  const p = list[idx];

  const onKey = (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setSel(Math.min(idx + 1, list.length - 1)); }
    if (e.key === 'ArrowUp') { e.preventDefault(); setSel(Math.max(idx - 1, 0)); }
  };

  return (
    <div className="explorer" tabIndex={0} onKeyDown={onKey}>
      <aside className="ex-side">
        <small>Categorías</small>
        {cats.map((c) => (
          <button key={c} className={`ex-cat${cat === c ? ' active' : ''}`} onClick={() => { setCat(c); setSel(0); }}>
            {c}
            <span>{c === 'Todos' ? projectsData.length : projectsData.filter((x) => x.category === c).length}</span>
          </button>
        ))}
      </aside>

      <div className="ex-list">
        {list.map((item, i) => (
          <button key={item.name} className={`ex-row${i === idx ? ' active' : ''}`} onClick={() => setSel(i)}>
            <FiFolder /> {item.name}
          </button>
        ))}
      </div>

      {p && (
        <motion.div key={p.name} className="ex-preview" initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.25 }}>
          {p.image ? <img src={p.image} alt={p.name} /> : <div className="ex-placeholder"><FiFolder /><span>Sin imagen</span></div>}
          <div className="ex-info">
            <div className="ex-meta">
              <span className="meta mono">{p.category}</span>
              <span className={`status ${p.enProceso ? 'wip' : 'done'}`}>
                <i /> {p.enProceso ? 'En proceso' : 'Terminado'}
              </span>
            </div>
            <h3>{p.name}</h3>
            <p>{p.description}</p>
            <div className="tags">{p.technology.map((t) => <span className="tag" key={t}>{t}</span>)}</div>
            <a className="cmd-btn" href={p.url} target="_blank" rel="noreferrer"><FiGithub /> Ver código <FiExternalLink className="ext" /></a>
          </div>
        </motion.div>
      )}
    </div>
  );
}

/* ---------- Currículum (visor PDF) ---------- */
export function ResumeApp() {
  const [ready, setReady] = useState(false);
  const [lang, setLang] = useState('es');
  const hasEn = Boolean(headerData.resumePdfEn);
  const file = lang === 'en' && hasEn ? headerData.resumePdfEn : headerData.resumePdf;
  const name = lang === 'en' && hasEn ? 'CV_EN_JavierTorrecillaReyes.pdf' : 'CV_ES_JavierTorrecillaReyes.pdf';

  const pick = (l) => {
    setLang(l);
    setReady(false);
  };

  return (
    <div className="pdf-app">
      <div className="pdf-bar">
        <div className="pdf-left">
          <span className="mono pdf-name">{name}</span>
          <div className="lang-switch" role="group" aria-label="Idioma del currículum">
            <FiGlobe />
            <button className={lang === 'es' ? 'on' : ''} onClick={() => pick('es')}>ES</button>
            <button
              className={lang === 'en' ? 'on' : ''}
              onClick={() => hasEn && pick('en')}
              disabled={!hasEn}
              title={hasEn ? 'Ver en inglés' : 'Versión en inglés no disponible'}
            >EN</button>
          </div>
        </div>
        <div className="pdf-actions">
          <a className="btn" href={file} target="_blank" rel="noreferrer"><FiExternalLink /> Abrir</a>
          <a className="btn primary" href={file} download><FiDownload /> Descargar</a>
        </div>
      </div>
      <div className="pdf-stage">
        {!ready && (
          <div className="pdf-load">
            <div className="shimmer" />
            <span className="mono">cargando documento…</span>
          </div>
        )}
        <iframe key={file} title="Currículum" src={file} onLoad={() => setReady(true)} />
      </div>
    </div>
  );
}

/* ---------- Contacto (cliente de correo) ---------- */
export function ContactApp() {
  const [name, setName] = useState('');
  const [from, setFrom] = useState('');
  const [subject, setSubject] = useState('Contacto desde el portfolio');
  const [message, setMessage] = useState('');

  const send = (e) => {
    e.preventDefault();
    const body = `${message}\n\n— ${name} (${from})`;
    window.location.href = `mailto:${contactsData.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div className="mail">
      <aside className="mail-side">
        <button className="mail-new active"><FiSend /> Nuevo mensaje</button>
        <div className="mail-side-foot"><FiMail /> {contactsData.email}</div>
        <Socials />
      </aside>
      <form className="mail-compose" onSubmit={send}>
        <div className="mail-row"><span>Para</span><div className="mail-to">{contactsData.email}</div></div>
        <div className="mail-row">
          <span>Nombre</span>
          <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Tu nombre" />
        </div>
        <div className="mail-row">
          <span>Tu email</span>
          <input type="email" required value={from} onChange={(e) => setFrom(e.target.value)} placeholder="tu@email.com" />
        </div>
        <div className="mail-row">
          <span>Asunto</span>
          <input value={subject} onChange={(e) => setSubject(e.target.value)} />
        </div>
        <textarea className="mail-body" required rows={8} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Escribe tu mensaje…" />
        <div className="mail-actions">
          <button className="btn primary" type="submit"><FiSend /> Enviar</button>
        </div>
      </form>
    </div>
  );
}

/* ---------- Terminal ---------- */
const APP_ALIASES = {
  sobre: 'about', 'sobre-mi': 'about', habilidades: 'skills', experiencia: 'experience',
  formacion: 'education', logros: 'achievements', proyectos: 'projects',
  curriculum: 'resume', contacto: 'contact',
};

const HELP = [
  'Comandos disponibles:',
  '  whoami           Quién soy',
  '  ls               Lista las carpetas del escritorio',
  '  cat sobre-mi     Lee mi presentación',
  '  skills           Lista mis tecnologías',
  '  contacto         Datos de contacto',
  '  abrir <carpeta>  Abre una carpeta (p. ej. abrir proyectos)',
  '  clear            Limpia la terminal',
];

function runCommand(raw, openApp) {
  const cmd = raw.trim().toLowerCase().replace(/\s+/g, ' ');
  const out = (...texts) => texts.map((text) => ({ text, kind: 'out' }));
  if (!cmd) return [];
  if (cmd === 'help') return out(...HELP);
  if (cmd === 'whoami') return out(headerData.name, headerData.title);
  if (cmd === 'ls') return out('Sobre mí/  Habilidades/  Experiencia/  Formación/  Logros/  Proyectos/  Currículum.pdf  Contacto/');
  if (cmd === 'cat sobre-mi') return out(aboutData.description1, ...(aboutData.description2 ? ['', aboutData.description2] : []));
  if (cmd === 'skills') return out(skillsData.map((s) => s.name).join(', '));
  if (cmd === 'contacto') {
    return out(`Email:     ${contactsData.email}`, `Teléfono:  ${contactsData.phone}`, `Ubicación: ${contactsData.address}`);
  }
  if (cmd.startsWith('abrir ')) {
    const name = cmd.slice(6);
    const id = APP_ALIASES[name];
    if (id) {
      openApp(id);
      return out(`Abriendo ${name}…`);
    }
    return [{ text: `abrir: no existe la carpeta "${name}"`, kind: 'err' }];
  }
  return [{ text: `comando no encontrado: ${raw.trim()}`, kind: 'err' }];
}

export function TerminalApp({ openApp }) {
  const [lines, setLines] = useState([
    { text: 'Terminal de Javier. Escribe "help" para ver los comandos.', kind: 'out' },
  ]);
  const [input, setInput] = useState('');
  const boxRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (boxRef.current) boxRef.current.scrollTop = boxRef.current.scrollHeight;
  }, [lines]);

  const submit = (e) => {
    e.preventDefault();
    const cmd = input.trim();
    setInput('');
    if (cmd.toLowerCase() === 'clear') {
      setLines([]);
      return;
    }
    const result = runCommand(cmd, openApp);
    if (cmd) setLines((prev) => [...prev, { text: cmd, kind: 'cmd' }, ...result]);
  };

  return (
    <div className="terminal" ref={boxRef} onClick={() => inputRef.current?.focus()}>
      {lines.map((l, i) =>
        l.kind === 'cmd' ? (
          <p className="term-line cmd" key={i}><span className="prompt">javier@portfolio:~$ </span>{l.text}</p>
        ) : (
          <p className={`term-line${l.kind === 'err' ? ' err' : ''}`} key={i}>{l.text || ' '}</p>
        ),
      )}
      <form className="term-input" onSubmit={submit}>
        <span className="prompt">javier@portfolio:~$</span>
        <input ref={inputRef} value={input} onChange={(e) => setInput(e.target.value)} autoFocus spellCheck={false} aria-label="Comando" />
      </form>
    </div>
  );
}
