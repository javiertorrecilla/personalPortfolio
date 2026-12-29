import { useEffect, useState } from 'react';

export function useClock() {
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);
  return now;
}

export function useViewport() {
  const [vp, setVp] = useState({ w: window.innerWidth, h: window.innerHeight });
  useEffect(() => {
    const onResize = () => setVp({ w: window.innerWidth, h: window.innerHeight });
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);
  return vp;
}

export const isMobile = () => window.matchMedia('(max-width: 720px)').matches;

// Tablets y móviles: un toque abre la carpeta (no hay doble clic)
export const isTouchLike = () =>
  window.matchMedia('(max-width: 1024px), (pointer: coarse)').matches;
