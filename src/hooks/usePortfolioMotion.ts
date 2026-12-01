import { useEffect, type RefObject } from 'react';
import gsap from 'gsap';

interface UsePortfolioMotionOptions {
  rootRef: RefObject<HTMLDivElement | null>;
  introDone: boolean;
}

export function usePortfolioMotion({ rootRef, introDone }: UsePortfolioMotionOptions) {
  // Hero entrance right as intro curtain fades out
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const heroItems = gsap.utils.toArray<HTMLElement>(root.querySelectorAll('[data-hero-reveal]'));
    if (heroItems.length === 0) return;

    if (!introDone) {
      gsap.set(heroItems, { y: 20, opacity: 0 });
      return;
    }

    const tween = gsap.to(heroItems, {
      y: 0,
      opacity: 1,
      duration: 0.8,
      stagger: 0.08,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
    });

    return () => {
      tween.kill();
    };
  }, [rootRef, introDone]);
}
