import { FiUser, FiCode, FiBriefcase, FiBookOpen, FiAward, FiGrid, FiFileText, FiMail, FiTerminal } from 'react-icons/fi';
import {
  AboutApp, SkillsApp, ExperienceApp, EducationApp, AchievementsApp,
  ProjectsApp, ResumeApp, ContactApp, TerminalApp,
} from './AppContents';

export const APPS = [
  { id: 'about', label: 'Sobre mí', icon: FiUser, color: '#3b82f6', component: AboutApp },
  { id: 'skills', label: 'Habilidades', icon: FiCode, color: '#10b981', width: 780, height: 580, component: SkillsApp },
  { id: 'experience', label: 'Experiencia', icon: FiBriefcase, color: '#f59e0b', component: ExperienceApp },
  { id: 'education', label: 'Formación', icon: FiBookOpen, color: '#8b5cf6', component: EducationApp },
  { id: 'achievements', label: 'Logros', icon: FiAward, color: '#ec4899', width: 780, height: 580, component: AchievementsApp },
  { id: 'projects', label: 'Proyectos', icon: FiGrid, color: '#06b6d4', width: 780, height: 560, component: ProjectsApp },
  { id: 'resume', label: 'Currículum', icon: FiFileText, color: '#ef4444', width: 860, height: 680, component: ResumeApp },
  { id: 'contact', label: 'Contacto', icon: FiMail, color: '#eab308', width: 560, height: 560, component: ContactApp },
  { id: 'terminal', label: 'Terminal', icon: FiTerminal, color: '#334155', width: 660, height: 420, component: TerminalApp },
];

export const getApp = (id) => APPS.find((a) => a.id === id);
