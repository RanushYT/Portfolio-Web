import { useEffect, useRef, useState } from 'react';

const DECODE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*+';

function useScrollDecode(
  targetText: string,
  triggered: boolean,
  options?: { durationMs?: number; delayMs?: number; scrambleIntervalMs?: number },
) {
  const { durationMs = 1800, delayMs = 0, scrambleIntervalMs = 55 } = options || {};
  const [displayText, setDisplayText] = useState(targetText);
  const hasPlayedRef = useRef(false);

  useEffect(() => {
    if (!triggered || hasPlayedRef.current) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      hasPlayedRef.current = true;
      setDisplayText(targetText);
      return;
    }

    let rafId: number | null = null;
    let timeoutId: number | null = null;

    const startDecode = () => {
      hasPlayedRef.current = true;
      const startTime = performance.now();
      let lastScrambleTime = 0;
      const length = targetText.length;

      const step = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / durationMs, 1);
        // Ease out gently so the tail settles slowly and deliberately
        const eased = 1 - Math.pow(1 - progress, 1.8);
        const revealedCount = Math.floor(eased * length);

        if (now - lastScrambleTime >= scrambleIntervalMs || progress >= 1) {
          lastScrambleTime = now;
          let next = '';
          for (let i = 0; i < length; i++) {
            const ch = targetText[i];
            if (ch === ' ' || ch === ',' || ch === '.' || ch === "'" || ch === '-' || ch === '&') {
              next += ch;
            } else if (i < revealedCount) {
              next += ch;
            } else {
              next += DECODE_CHARS[Math.floor(Math.random() * DECODE_CHARS.length)];
            }
          }
          setDisplayText(next);
        }

        if (progress < 1) {
          rafId = requestAnimationFrame(step);
        } else {
          setDisplayText(targetText);
        }
      };

      rafId = requestAnimationFrame(step);
    };

    if (delayMs > 0) {
      timeoutId = window.setTimeout(startDecode, delayMs);
    } else {
      startDecode();
    }

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      if (timeoutId !== null) window.clearTimeout(timeoutId);
    };
  }, [triggered, targetText, durationMs, delayMs, scrambleIntervalMs]);

  return displayText;
}

function renderDecodedWithHighlights(
  decoded: string,
  target: string,
  highlights: Array<{ phrase: string; className: string }>,
) {
  const parts: Array<{ text: string; className?: string }> = [];
  let cursor = 0;

  for (const { phrase, className } of highlights) {
    const idx = target.indexOf(phrase, cursor);
    if (idx === -1) continue;
    if (idx > cursor) {
      parts.push({ text: decoded.slice(cursor, idx) });
    }
    parts.push({ text: decoded.slice(idx, idx + phrase.length), className });
    cursor = idx + phrase.length;
  }

  if (cursor < target.length) {
    parts.push({ text: decoded.slice(cursor) });
  }

  return parts.map((part, i) =>
    part.className ? (
      <strong key={i} className={part.className}>
        {part.text}
      </strong>
    ) : (
      <span key={i}>{part.text}</span>
    ),
  );
}

const BIO_PARAGRAPH_1 =
  "I'm a Computer Engineering Student at the University of Peradeniya who designs and develops AI-driven solutions and automation workflows. I focus on engineering practical software and tools that solve high-impact problems and eliminate repetitive manual tasks.";

const BIO_PARAGRAPH_2 =
  'Alongside software engineering, I create digital media and educational tech content, cultivating a combined community of 150K+ across Facebook and YouTube.';

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setInView(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const titleText = useScrollDecode('About Me', inView, {
    durationMs: 1300,
    delayMs: 100,
    scrambleIntervalMs: 60,
  });
  const bio1Text = useScrollDecode(BIO_PARAGRAPH_1, inView, {
    durationMs: 2600,
    delayMs: 250,
    scrambleIntervalMs: 55,
  });
  const bio2Text = useScrollDecode(BIO_PARAGRAPH_2, inView, {
    durationMs: 2400,
    delayMs: 650,
    scrambleIntervalMs: 55,
  });

  const cell1Title = useScrollDecode('2nd Year Student', inView, {
    durationMs: 1500,
    delayMs: 350,
    scrambleIntervalMs: 60,
  });
  const cell2Title = useScrollDecode('AI & Automation', inView, {
    durationMs: 1500,
    delayMs: 520,
    scrambleIntervalMs: 60,
  });
  const cell3Title = useScrollDecode('Content Creator', inView, {
    durationMs: 1500,
    delayMs: 690,
    scrambleIntervalMs: 60,
  });
  const cell4Title = useScrollDecode('Completed Projects', inView, {
    durationMs: 1500,
    delayMs: 860,
    scrambleIntervalMs: 60,
  });

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative z-20 w-screen left-1/2 -translate-x-1/2 min-h-screen flex items-center bg-black text-slate-200 border-y border-white/5 scroll-mt-0 overflow-hidden"
    >
      {/* Main Content Container */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-8 pt-24 pb-16 sm:py-24">
        {/* Section Title with Subtle Minimal Highlight */}
        <div
          className={`mb-10 lg:mb-12 transition-all duration-1000 ease-out ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white inline-block relative">
            <span className="relative z-10 inline-block">
              {titleText}
              <span
                aria-hidden="true"
                className="absolute -left-1 bottom-0.5 w-[104%] h-2.5 rounded-sm -z-10 -rotate-[0.8deg] bg-white/20"
              />
            </span>
          </h2>
        </div>

        {/* 3-Column Desktop Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Column 1: Left Bio Content (5 cols) */}
          <article
            className={`lg:col-span-5 flex flex-col justify-between space-y-6 lg:pr-2 transition-all duration-1000 delay-150 ease-out ${
              inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
            }`}
          >
            <div className="space-y-5 text-base sm:text-lg leading-relaxed text-zinc-300 font-normal">
              <p>
                {renderDecodedWithHighlights(bio1Text, BIO_PARAGRAPH_1, [
                  {
                    phrase: 'Computer Engineering Student',
                    className: 'text-white font-semibold tracking-wide',
                  },
                  {
                    phrase: 'University of Peradeniya',
                    className: 'text-zinc-100 font-medium',
                  },
                  {
                    phrase: 'AI-driven solutions and automation workflows',
                    className: 'text-white font-semibold',
                  },
                ])}
              </p>
              <p>
                {renderDecodedWithHighlights(bio2Text, BIO_PARAGRAPH_2, [
                  {
                    phrase: '150K+ across Facebook and YouTube',
                    className: 'text-white font-semibold',
                  },
                ])}
              </p>
            </div>

            {/* Muted Monochrome Tagline */}
            <div className="pt-4 sm:pt-6">
              <p className="font-handwriting text-2xl sm:text-3xl text-zinc-300 tracking-wide leading-tight doodle-wobble inline-block cursor-default">
                Automate the Repetitive
                <br />
                Scale the Creative{' '}
                <span className="inline-block text-xl align-middle text-zinc-400">✦</span>
              </p>
            </div>
          </article>

          {/* Column 2: 2x2 Sharp Editorial Matrix (4 cols) */}
          <div
            className={`lg:col-span-4 relative transition-all duration-1000 delay-300 ease-out ${
              inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            <div className="grid grid-cols-2 border border-white/15 bg-black">
              {/* Cell 01: 2nd Year Student */}
              <div className="relative z-0 hover:z-20 p-3.5 sm:p-5 bg-black border-b border-r border-white/15 hover:bg-zinc-950 hover:ring-1 hover:ring-white/65 hover:scale-[1.06] hover:shadow-[0_14px_34px_rgba(0,0,0,0.85)] transition-all duration-200 ease-out flex flex-col justify-between min-h-[108px] sm:min-h-[144px] cursor-default">
                <div className="flex items-center justify-between text-zinc-500 mb-2 sm:mb-4">
                  <span className="font-mono text-[10px] sm:text-[11px] tracking-widest">01</span>
                  <svg className="w-4 h-4 text-zinc-300" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24">
                    <path d="M12 14l9-5-9-5-9 5 9 5z" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xs sm:text-[15px] font-semibold text-white tracking-tight">
                    {cell1Title}
                  </h3>
                  <p className="text-[11px] sm:text-xs text-zinc-400 mt-1 leading-snug">
                    University of Peradeniya • Comp Eng
                  </p>
                </div>
              </div>

              {/* Cell 02: AI & Automation */}
              <div className="relative z-0 hover:z-20 p-3.5 sm:p-5 bg-black border-b border-white/15 hover:bg-zinc-950 hover:ring-1 hover:ring-white/65 hover:scale-[1.06] hover:shadow-[0_14px_34px_rgba(0,0,0,0.85)] transition-all duration-200 ease-out flex flex-col justify-between min-h-[108px] sm:min-h-[144px] cursor-default">
                <div className="flex items-center justify-between text-zinc-500 mb-2 sm:mb-4">
                  <span className="font-mono text-[10px] sm:text-[11px] tracking-widest">02</span>
                  <svg className="w-4 h-4 text-zinc-300" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24">
                    <path d="M13 10V3L4 14h7v7l9-11h-7z" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xs sm:text-[15px] font-semibold text-white tracking-tight">
                    {cell2Title}
                  </h3>
                  <p className="text-[11px] sm:text-xs text-zinc-400 mt-1 leading-snug">
                    LLMs &amp; intelligent workflow agents
                  </p>
                </div>
              </div>

              {/* Cell 03: Content Creator */}
              <div className="relative z-0 hover:z-20 p-3.5 sm:p-5 bg-black border-r border-white/15 hover:bg-zinc-950 hover:ring-1 hover:ring-white/65 hover:scale-[1.06] hover:shadow-[0_14px_34px_rgba(0,0,0,0.85)] transition-all duration-200 ease-out flex flex-col justify-between min-h-[108px] sm:min-h-[144px] cursor-default">
                <div className="flex items-center justify-between text-zinc-500 mb-2 sm:mb-4">
                  <span className="font-mono text-[10px] sm:text-[11px] tracking-widest">03</span>
                  <svg className="w-4 h-4 text-zinc-300" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24">
                    <path d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xs sm:text-[15px] font-semibold text-white tracking-tight">
                    {cell3Title}
                  </h3>
                  <p className="text-[11px] sm:text-xs text-zinc-400 mt-1 leading-snug">
                    225K+ Facebook • 10K+ YouTube
                  </p>
                </div>
              </div>

              {/* Cell 04: Completed Projects */}
              <div className="relative z-0 hover:z-20 p-3.5 sm:p-5 bg-black hover:bg-zinc-950 hover:ring-1 hover:ring-white/65 hover:scale-[1.06] hover:shadow-[0_14px_34px_rgba(0,0,0,0.85)] transition-all duration-200 ease-out flex flex-col justify-between min-h-[108px] sm:min-h-[144px] cursor-default">
                <div className="flex items-center justify-between text-zinc-500 mb-2 sm:mb-4">
                  <span className="font-mono text-[10px] sm:text-[11px] tracking-widest">04</span>
                  <svg className="w-4 h-4 text-zinc-300" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24">
                    <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xs sm:text-[15px] font-semibold text-white tracking-tight">
                    {cell4Title}
                  </h3>
                  <p className="text-[11px] sm:text-xs text-zinc-400 mt-1 leading-snug">
                    5+ Projects • AI, Robotics &amp; Desktop
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Column 3: Right Quote with Wavy Underline (3 cols) */}
          <aside
            className={`lg:col-span-3 flex flex-col justify-center items-start lg:pl-4 pt-4 lg:pt-12 doodle-wobble cursor-default transition-all duration-1000 delay-500 ease-out ${
              inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
            }`}
          >
            <blockquote className="relative">
              <p className="font-handwriting text-3xl sm:text-4xl text-zinc-100 font-semibold leading-tight tracking-wide drop-shadow-md">
                “Curious Minds
                <br />
                Build Brighter
                <br />
                Futures”
              </p>
              <div aria-hidden="true" className="mt-3 text-zinc-500">
                <svg className="w-24 h-4 overflow-visible stroke-zinc-500" fill="none" viewBox="0 0 100 12">
                  <path
                    d="M2 7C22 1.5 42 12.5 62 7C72 4 88 4 98 7"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeWidth="2"
                  />
                </svg>
              </div>
            </blockquote>
          </aside>
        </div>
      </div>
    </section>
  );
}
