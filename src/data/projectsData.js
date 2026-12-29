import portfolio from "../assets/png/portfolio.png";
import veredictAI from "../assets/png/veredictAI.png";

export const projectsData = [
    {
    name: "Portfolio Personal",
    enProceso: true,
    description: "Portafolio personal desarrollado con React y JavaScript, mostrando proyectos, habilidades y currículum.",
    category: "Frontend",
    technology: ["React", "JavaScript"],
    url: "https://github.com/javiertorrecilla/personalPortfolio",
    image: portfolio,
  },
  {
    name: "VeredictAI",
    enProceso: false,
    description: "Herramienta de apoyo judicial y algoritmo desarrollado en Python para la generación de grafos y clasificación de delitos contra la propiedad.",
    category: "Inteligencia Artificial",
    technology: ["Python"],
    url: "https://github.com/javiertorrecilla/VeredictAI",
    image: veredictAI,
  },
]