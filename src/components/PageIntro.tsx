import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

interface PageIntroProps {
  onComplete: () => void;
}

export default function PageIntro({ onComplete }: PageIntroProps) {
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [percent, setPercent] = useState(0);
  const overlayRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const completedRef = useRef(false);

  useEffect(() => {
    if (!visible) {
      if (!completedRef.current) {
        completedRef.current = true;
        onComplete();
      }
      return;
    }

    const overlay = overlayRef.current;
    const content = contentRef.current;
    const bar = barRef.current;
    if (!overlay || !content || !bar) return;

    const progress = { value: 0 };

    const tl = gsap.timeline({
      onComplete: () => {
        if (!completedRef.current) {
          completedRef.current = true;
          setVisible(false);
          onComplete();
        }
      },
    });

    tl.to(progress, {
      value: 100,
      duration: 0.68,
      ease: 'power2.inOut',
      onUpdate: () => {
        const next = Math.round(progress.value);
        setPercent(next);
        gsap.set(bar, { scaleX: progress.value / 100 });
      },
    })
      .to(
        content,
        {
          y: -14,
          opacity: 0,
          duration: 0.3,
          ease: 'power3.in',
        },
        '+=0.05',
      )
      .add(() => {
        if (!completedRef.current) {
          completedRef.current = true;
          onComplete();
        }
      }, '-=0.14')
      .to(
        overlay,
        {
          opacity: 0,
          duration: 0.38,
          ease: 'power2.out',
          onComplete: () => {
            setVisible(false);
          },
        },
        '<',
      );

    return () => {
      tl.kill();
    };
  }, [visible, onComplete]);

  if (!visible) return null;

  return (
    <div
      ref={overlayRef}
      aria-hidden="true"
      className="fixed inset-0 z-[10001] flex items-center justify-center bg-[#fbfbfd] pointer-events-none select-none"
    >
      <div ref={contentRef} className="flex flex-col items-center gap-4 px-6">
        <div className="flex items-baseline gap-3">
          <span className="font-sans text-lg sm:text-xl font-bold tracking-tight text-gray-950">
            Ranusha.
          </span>
          <span className="font-mono text-sm sm:text-base font-semibold tabular-nums text-gray-500 min-w-[3.2ch] text-right">
            {percent}%
          </span>
        </div>
        <div className="w-40 h-[2px] bg-gray-200/90 rounded-full overflow-hidden">
          <div
            ref={barRef}
            className="h-full w-full bg-gray-950 origin-left scale-x-0"
          />
        </div>
      </div>
    </div>
  );
}
