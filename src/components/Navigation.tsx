import { useCallback, useEffect, useLayoutEffect, useRef, useState, type MouseEvent } from 'react';
import { motion } from 'motion/react';
import { scrollToSectionId } from '../lib/smoothScroll';
import type { NavItem } from '../types';

const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

export default function Navigation() {
  const [activeSection, setActiveSection] = useState('home');
  const [pillStyle, setPillStyle] = useState<{ left: number; width: number; ready: boolean }>({
    left: 0,
    width: 0,
    ready: false,
  });

  const navRef = useRef<HTMLElement | null>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const scrollLockUntilRef = useRef<number>(0);

  const updatePillPosition = useCallback((sectionId: string) => {
    const activeEl = linkRefs.current[sectionId];
    if (!activeEl) return;
    setPillStyle({
      left: activeEl.offsetLeft,
      width: activeEl.offsetWidth,
      ready: true,
    });
  }, []);

  useLayoutEffect(() => {
    updatePillPosition(activeSection);
  }, [activeSection, updatePillPosition]);

  useEffect(() => {
    const navEl = navRef.current;
    if (!navEl) return;

    const handleResize = () => updatePillPosition(activeSection);
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(navEl);
    window.addEventListener('resize', handleResize);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener('resize', handleResize);
    };
  }, [activeSection, updatePillPosition]);

  useEffect(() => {
    const releaseScrollLock = () => {
      scrollLockUntilRef.current = 0;
    };

    const handleScroll = () => {
      if (Date.now() < scrollLockUntilRef.current) return;

      const scrollY = window.pageYOffset || document.documentElement.scrollTop;
      const sections = NAV_ITEMS.map((item) => item.href.substring(1));

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop - 140;
          const height = el.offsetHeight;
          if (scrollY >= top && scrollY < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('wheel', releaseScrollLock, { passive: true });
    window.addEventListener('touchstart', releaseScrollLock, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('wheel', releaseScrollLock);
      window.removeEventListener('touchstart', releaseScrollLock);
    };
  }, []);

  const scrollToSection = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.substring(1);
    scrollLockUntilRef.current = Date.now() + 850;
    setActiveSection(targetId);
    scrollToSectionId(targetId);
  };

  return (
    <header
      id="site-header"
      className="w-full pt-6 pb-4 px-4 sm:px-8 max-w-6xl mx-auto relative flex items-center justify-center sticky top-0 z-50 backdrop-blur-[3px]"
    >
      {/* Center Floating Pill Menu */}
      <nav
        ref={navRef}
        id="navbar-links"
        aria-label="Main Navigation"
        className="relative flex items-center bg-white/95 backdrop-blur-md px-1.5 sm:px-3 py-1.5 rounded-full border border-gray-200/80 shadow-sm text-xs sm:text-sm font-medium text-gray-600 gap-0.5 sm:gap-1 transition-shadow duration-200 hover:shadow-md max-w-full overflow-x-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
      >
        {/* Single persistent gliding active pill */}
        {pillStyle.ready && (
          <motion.span
            aria-hidden="true"
            initial={false}
            animate={{
              x: pillStyle.left,
              width: pillStyle.width,
            }}
            transition={{
              type: 'spring',
              stiffness: 320,
              damping: 30,
              mass: 0.75,
            }}
            className="absolute left-0 top-1.5 bottom-1.5 rounded-full bg-zinc-950 shadow-sm pointer-events-none"
          />
        )}

        {NAV_ITEMS.map((item) => {
          const sectionId = item.href.substring(1);
          const isActive = activeSection === sectionId;
          return (
            <a
              key={item.href}
              ref={(el) => {
                linkRefs.current[sectionId] = el;
              }}
              href={item.href}
              onClick={(e) => scrollToSection(e, item.href)}
              className={`nav-link relative z-10 px-2.5 sm:px-4 py-1 sm:py-1.5 rounded-full transition-colors duration-200 whitespace-nowrap ${
                isActive
                  ? 'text-white'
                  : 'text-gray-600 hover:text-gray-950'
              }`}
            >
              {item.label}
            </a>
          );
        })}
      </nav>
    </header>
  );
}
