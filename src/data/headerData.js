import resume from '../assets/pdf/CV_ES_JavierTorrecillaReyes.pdf';
import foto from '../assets/png/fotoPersonal.png';

// Detecta automáticamente el CV en inglés: basta con colocar
// src/assets/pdf/CV_EN_JavierTorrecillaReyes.pdf (sin tocar nada más).
const enCv = import.meta.glob('../assets/pdf/CV_EN_*.pdf', { eager: true, import: 'default' });

export const headerData = {
    name: 'Javier Torrecilla Reyes',
    title: "Ingeniero de Software",
    desciption:"La calidad nunca es un accidente, siempre resulta de cuatro cosas: intención, esfuerzo sincero, dirección inteligente y ejecutoria con talento. - William Foster.",
    image: foto,
    resumePdf: resume,
    resumePdfEn: Object.values(enCv)[0] ?? null,
}
