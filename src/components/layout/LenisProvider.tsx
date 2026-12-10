import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const PERSUADE_ROUTES = new Set([
  '/',
  '/pricing',
  '/explore',
  '/@northstarlearn',
  '/@teachername',
]);

/**
 * Enables smooth Lenis scrolling exclusively on long-form Persuade & Discovery routes,
 * synced with GSAP ScrollTrigger and respecting prefers-reduced-motion.
 * Excluded from dense Operate dashboards and Exam Room so native scroll stays instantaneous.
 */
export function LenisController() {
  const location = useLocation();
  const lenisRef = useRef<Lenis | null>(null);
  const enabled = PERSUADE_ROUTES.has(location.pathname);

  useEffect(() => {
    if (!enabled) {
      if (lenisRef.current) {
        lenisRef.current.destroy();
        lenisRef.current = null;
      }
      return;
    }

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      respectReducedMotion: true,
      stopInertiaOnNavigate: true,
      anchors: true,
    });

    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(onTick);
      lenis.off('scroll', ScrollTrigger.update);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [enabled]);

  useEffect(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    }
    ScrollTrigger.refresh();
  }, [location.pathname]);

  return null;
}
