import type Lenis from 'lenis';

let activeLenis: Lenis | null = null;

export function setLenisInstance(instance: Lenis | null) {
  activeLenis = instance;
}

export function getLenisInstance(): Lenis | null {
  return activeLenis;
}

export function scrollToSectionId(sectionId: string, offset = -96) {
  const targetEl = document.getElementById(sectionId);
  if (!targetEl) return;

  if (activeLenis) {
    activeLenis.scrollTo(targetEl, {
      offset,
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });
    return;
  }

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  targetEl.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
}
