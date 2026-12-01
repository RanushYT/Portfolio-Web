import { useEffect, type RefObject } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { setLenisInstance } from '../lib/smoothScroll';

gsap.registerPlugin(ScrollTrigger, SplitText);

interface UsePortfolioMotionOptions {
  rootRef: RefObject<HTMLDivElement | null>;
  introDone: boolean;
}

export function usePortfolioMotion({ rootRef, introDone }: UsePortfolioMotionOptions) {
  // 1. Initialize Lenis smooth scroll + ScrollTrigger synchronization
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setLenisInstance(null);
      return;
    }

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
      syncTouch: false,
      touchMultiplier: 1.4,
    });

    setLenisInstance(lenis);
    document.documentElement.classList.add('lenis', 'lenis-smooth');

    lenis.on('scroll', ScrollTrigger.update);

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    // Sync body overflow lock (used by modals) with Lenis stop/start
    const bodyObserver = new MutationObserver(() => {
      if (document.body.style.overflow === 'hidden') {
        lenis.stop();
      } else {
        lenis.start();
      }
    });
    bodyObserver.observe(document.body, { attributes: true, attributeFilter: ['style'] });

    return () => {
      bodyObserver.disconnect();
      gsap.ticker.remove(onTick);
      lenis.destroy();
      setLenisInstance(null);
      document.documentElement.classList.remove('lenis', 'lenis-smooth');
    };
  }, []);

  // 2. Hero entrance right as intro curtain fades out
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

  // 3. Scroll-driven transitions and section reveals
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const splitInstances: SplitText[] = [];
    let isUnmounted = false;

    const ctx = gsap.context(() => {
      // A. HOME (HERO) → NEXT SECTION CONTINUOUS TRANSITION
      // Hero slowly lags upward (parallax), scales down to ~0.95, and fades gently
      // while the next section (z-20) slides smoothly over it.
      const heroSection = root.querySelector<HTMLElement>('#home');
      const heroStage = root.querySelector<HTMLElement>('[data-hero-stage]');
      const heroPortrait = root.querySelector<HTMLElement>('[data-hero-portrait]');

      if (heroSection && heroStage) {
        gsap.fromTo(
          heroStage,
          { y: 0, scale: 1, opacity: 1 },
          {
            y: 72,
            scale: 0.95,
            opacity: 0.22,
            ease: 'none',
            transformOrigin: 'center top',
            scrollTrigger: {
              trigger: heroSection,
              start: 'top top',
              end: 'bottom top',
              scrub: true,
              invalidateOnRefresh: true,
            },
          },
        );
      }

      if (heroSection && heroPortrait) {
        gsap.fromTo(
          heroPortrait,
          { y: 0 },
          {
            y: -28,
            ease: 'none',
            scrollTrigger: {
              trigger: heroSection,
              start: 'top top',
              end: 'bottom top',
              scrub: true,
              invalidateOnRefresh: true,
            },
          },
        );
      }

      // B. MASKED SECTION HEADINGS (overflow hidden slide up, 0.8s, power3.out)
      const headingMasks = gsap.utils.toArray<HTMLElement>('[data-heading-mask]');
      headingMasks.forEach((mask) => {
        const inner = mask.querySelector<HTMLElement>('[data-heading-inner]');
        if (!inner) return;

        gsap.fromTo(
          inner,
          { yPercent: 110, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: mask,
              start: 'top 85%',
              once: true,
            },
          },
        );
      });

      // C. ABOUT ME TEXT: LINE-BY-LINE REVEAL WITH 0.08s STAGGER
      const aboutParagraphs = gsap.utils.toArray<HTMLElement>('[data-about-text]');
      const setupAboutLines = () => {
        if (isUnmounted) return;
        aboutParagraphs.forEach((p, idx) => {
          let hasPlayed = false;
          const split = SplitText.create(p, {
            type: 'lines',
            mask: 'lines',
            autoSplit: true,
            onSplit(self) {
              if (hasPlayed) {
                gsap.set(self.lines, { yPercent: 0, opacity: 1 });
                return;
              }
              return gsap.fromTo(
                self.lines,
                { yPercent: 110, opacity: 0 },
                {
                  yPercent: 0,
                  opacity: 1,
                  duration: 0.75,
                  stagger: 0.08,
                  delay: idx * 0.06,
                  ease: 'power3.out',
                  onComplete: () => {
                    hasPlayed = true;
                  },
                  scrollTrigger: {
                    trigger: p,
                    start: 'top 85%',
                    once: true,
                  },
                },
              );
            },
          });
          splitInstances.push(split);
        });
        ScrollTrigger.refresh();
      };

      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(setupAboutLines);
      } else {
        setupAboutLines();
      }

      // D. ABOUT ME CARDS & WHAT I DO CARDS (fade + move up, smooth stagger)
      const aboutCardsGroup = root.querySelector<HTMLElement>('[data-about-cards]');
      if (aboutCardsGroup) {
        const cards = aboutCardsGroup.querySelectorAll<HTMLElement>('[data-about-card]');
        if (cards.length > 0) {
          gsap.fromTo(
            cards,
            { y: 36, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.78,
              stagger: 0.1,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: aboutCardsGroup,
                start: 'top 85%',
                once: true,
              },
            },
          );
        }
      }

      const worksCardsGroup = root.querySelector<HTMLElement>('[data-works-cards]');
      if (worksCardsGroup) {
        const cards = worksCardsGroup.querySelectorAll<HTMLElement>('[data-works-card]');
        if (cards.length > 0) {
          gsap.fromTo(
            cards,
            { y: 40, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.8,
              stagger: 0.14,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: worksCardsGroup,
                start: 'top 85%',
                once: true,
              },
            },
          );
        }
      }

      // E. PROJECT CARDS (fade in + move up 40px, stagger 0.15s)
      const projectGroups = gsap.utils.toArray<HTMLElement>('[data-project-group]');
      projectGroups.forEach((group) => {
        const cards = group.querySelectorAll<HTMLElement>('[data-project-card]');
        if (cards.length === 0) return;

        gsap.fromTo(
          cards,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.82,
            stagger: 0.15,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: group,
              start: 'top 85%',
              once: true,
            },
          },
        );
      });

      // F. PROJECT IMAGES / MEDIA FRAMES (scale 1.1 -> 1 inside frame as they enter)
      const projectMedias = gsap.utils.toArray<HTMLElement>('[data-project-media]');
      projectMedias.forEach((media) => {
        gsap.fromTo(
          media,
          { scale: 1.1 },
          {
            scale: 1,
            duration: 0.95,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: media,
              start: 'top 85%',
              once: true,
            },
          },
        );
      });

      // G. SKILLS & CONTACT REVEALS (consistent transform + opacity flow)
      const skillsGroup = root.querySelector<HTMLElement>('[data-skills-cards]');
      if (skillsGroup) {
        const cards = skillsGroup.querySelectorAll<HTMLElement>('[data-skills-card]');
        if (cards.length > 0) {
          gsap.fromTo(
            cards,
            { y: 36, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.78,
              stagger: 0.12,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: skillsGroup,
                start: 'top 85%',
                once: true,
              },
            },
          );
        }
      }

      const contactGroup = root.querySelector<HTMLElement>('[data-contact-cards]');
      if (contactGroup) {
        const cards = contactGroup.querySelectorAll<HTMLElement>('[data-contact-card]');
        if (cards.length > 0) {
          gsap.fromTo(
            cards,
            { y: 28, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.7,
              stagger: 0.08,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: contactGroup,
                start: 'top 85%',
                once: true,
              },
            },
          );
        }
      }

      // H. GENTLE ACCENT / SUBTITLE REVEALS
      const fadeAccents = gsap.utils.toArray<HTMLElement>('[data-reveal-fade]');
      fadeAccents.forEach((el) => {
        gsap.fromTo(
          el,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.72,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 85%',
              once: true,
            },
          },
        );
      });
    }, root);

    const handleLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', handleLoad);

    return () => {
      isUnmounted = true;
      window.removeEventListener('load', handleLoad);
      splitInstances.forEach((s) => s.revert());
      ctx.revert();
    };
  }, [rootRef]);
}
