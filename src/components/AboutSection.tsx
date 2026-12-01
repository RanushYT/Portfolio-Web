import { useEffect, useRef } from 'react';

interface Pluck {
  pluckPos: number;
  amp: number;
  startTime: number;
  freq: number;
  decay: number;
  spread: number;
}

interface StringModel {
  base: number;
  plucks: Pluck[];
}

function DarkGuitarGridCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const SPACING = 36;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let hStrings: StringModel[] = [];
    let vStrings: StringModel[] = [];

    const mouse = {
      prevX: -1000,
      prevY: -1000,
      active: false,
    };

    function segmentsIntersect(
      x1: number, y1: number, x2: number, y2: number,
      x3: number, y3: number, x4: number, y4: number,
    ) {
      const det = (x2 - x1) * (y4 - y3) - (y2 - y1) * (x4 - x3);
      if (det === 0) return null;
      const lambda = ((y4 - y3) * (x4 - x1) + (x3 - x4) * (y4 - y1)) / det;
      const gamma = ((y1 - y2) * (x4 - x1) + (x2 - x1) * (y4 - y1)) / det;
      if (lambda >= 0 && lambda <= 1 && gamma >= 0 && gamma <= 1) {
        return {
          x: x1 + lambda * (x2 - x1),
          y: y1 + lambda * (y2 - y1),
        };
      }
      return null;
    }

    function createStrings() {
      if (!canvas || !ctx) return;
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const numH = Math.ceil(height / SPACING) + 2;
      const numV = Math.ceil(width / SPACING) + 2;

      const oldH = new Map(hStrings.map((s) => [Math.round(s.base), s.plucks]));
      const oldV = new Map(vStrings.map((s) => [Math.round(s.base), s.plucks]));

      hStrings = [];
      for (let i = 0; i <= numH; i++) {
        const y = i * SPACING;
        hStrings.push({ base: y, plucks: oldH.get(y) || [] });
      }

      vStrings = [];
      for (let i = 0; i <= numV; i++) {
        const x = i * SPACING;
        vStrings.push({ base: x, plucks: oldV.get(x) || [] });
      }
    }

    createStrings();
    const resizeObserver = new ResizeObserver(createStrings);
    resizeObserver.observe(canvas);

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const currentX = e.clientX - rect.left;
      const currentY = e.clientY - rect.top;

      if (currentX < 0 || currentX > rect.width || currentY < 0 || currentY > rect.height) {
        mouse.active = false;
        return;
      }

      if (!mouse.active) {
        mouse.prevX = currentX;
        mouse.prevY = currentY;
        mouse.active = true;
        return;
      }

      const dx = currentX - mouse.prevX;
      const dy = currentY - mouse.prevY;
      const speed = Math.hypot(dx, dy);

      if (!prefersReducedMotion && speed > 1.2) {
        const now = performance.now();

        const minY = Math.min(mouse.prevY, currentY);
        const maxY = Math.max(mouse.prevY, currentY);
        for (let i = 0; i < hStrings.length; i++) {
          const str = hStrings[i];
          if (str.base >= minY - 4 && str.base <= maxY + 4) {
            const isect = segmentsIntersect(
              mouse.prevX, mouse.prevY, currentX, currentY,
              0, str.base, width, str.base,
            );
            const pluckX = isect ? isect.x : (mouse.prevX + currentX) * 0.5;
            const impulse = Math.min(Math.max(Math.abs(dy) * 0.45 + speed * 0.1, 3.5), 24);
            const direction = dy >= 0 ? 1 : -1;

            str.plucks.push({
              pluckPos: pluckX,
              amp: impulse * direction,
              startTime: now,
              freq: 0.038 + Math.random() * 0.008,
              decay: 0.0055,
              spread: 120 + Math.min(speed * 3, 140),
            });
            if (str.plucks.length > 5) str.plucks.shift();
          }
        }

        const minX = Math.min(mouse.prevX, currentX);
        const maxX = Math.max(mouse.prevX, currentX);
        for (let i = 0; i < vStrings.length; i++) {
          const str = vStrings[i];
          if (str.base >= minX - 4 && str.base <= maxX + 4) {
            const isect = segmentsIntersect(
              mouse.prevX, mouse.prevY, currentX, currentY,
              str.base, 0, str.base, height,
            );
            const pluckY = isect ? isect.y : (mouse.prevY + currentY) * 0.5;
            const impulse = Math.min(Math.max(Math.abs(dx) * 0.45 + speed * 0.1, 3.5), 24);
            const direction = dx >= 0 ? 1 : -1;

            str.plucks.push({
              pluckPos: pluckY,
              amp: impulse * direction,
              startTime: now,
              freq: 0.038 + Math.random() * 0.008,
              decay: 0.0055,
              spread: 120 + Math.min(speed * 3, 140),
            });
            if (str.plucks.length > 5) str.plucks.shift();
          }
        }
      }

      mouse.prevX = currentX;
      mouse.prevY = currentY;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    let animationFrameId: number;

    function render() {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);
      const now = performance.now();
      const baseLineColor = 'rgba(255, 255, 255, 0.14)';

      // Horizontal white strings
      for (let i = 0; i < hStrings.length; i++) {
        const str = hStrings[i];
        if (str.plucks.length > 0) {
          str.plucks = str.plucks.filter((p) => {
            const t = now - p.startTime;
            return Math.abs(p.amp) * Math.exp(-t * p.decay) > 0.12 && t < 1500;
          });
        }

        if (str.plucks.length === 0 || prefersReducedMotion) {
          ctx.beginPath();
          ctx.strokeStyle = baseLineColor;
          ctx.lineWidth = 1;
          ctx.moveTo(0, str.base);
          ctx.lineTo(width, str.base);
          ctx.stroke();
          continue;
        }

        let maxVibe = 0;
        for (const p of str.plucks) {
          const t = now - p.startTime;
          const amp = Math.abs(p.amp) * Math.exp(-t * p.decay);
          if (amp > maxVibe) maxVibe = amp;
        }

        const step = 8;
        ctx.beginPath();
        let isFirst = true;
        for (let x = 0; x <= width + step; x += step) {
          let totalOffset = 0;
          for (let k = 0; k < str.plucks.length; k++) {
            const p = str.plucks[k];
            const t = now - p.startTime;
            const harmonic = p.amp * Math.sin(t * p.freq) * Math.exp(-t * p.decay);
            const dist = Math.abs(x - p.pluckPos);
            totalOffset += harmonic * Math.exp(-(dist * dist) / (2 * p.spread * p.spread));
          }
          const curY = str.base + totalOffset;
          if (isFirst) {
            ctx.moveTo(x, curY);
            isFirst = false;
          } else {
            ctx.lineTo(x, curY);
          }
        }

        const glowFactor = Math.min(maxVibe / 14, 1);
        ctx.strokeStyle =
          glowFactor > 0.05
            ? `rgba(255, 255, 255, ${0.28 + glowFactor * 0.55})`
            : baseLineColor;
        ctx.lineWidth = glowFactor > 0.05 ? 1 + glowFactor * 0.9 : 1;
        ctx.stroke();
      }

      // Vertical white strings
      for (let j = 0; j < vStrings.length; j++) {
        const str = vStrings[j];
        if (str.plucks.length > 0) {
          str.plucks = str.plucks.filter((p) => {
            const t = now - p.startTime;
            return Math.abs(p.amp) * Math.exp(-t * p.decay) > 0.12 && t < 1500;
          });
        }

        if (str.plucks.length === 0 || prefersReducedMotion) {
          ctx.beginPath();
          ctx.strokeStyle = baseLineColor;
          ctx.lineWidth = 1;
          ctx.moveTo(str.base, 0);
          ctx.lineTo(str.base, height);
          ctx.stroke();
          continue;
        }

        let maxVibe = 0;
        for (const p of str.plucks) {
          const t = now - p.startTime;
          const amp = Math.abs(p.amp) * Math.exp(-t * p.decay);
          if (amp > maxVibe) maxVibe = amp;
        }

        const step = 8;
        ctx.beginPath();
        let isFirst = true;
        for (let y = 0; y <= height + step; y += step) {
          let totalOffset = 0;
          for (let k = 0; k < str.plucks.length; k++) {
            const p = str.plucks[k];
            const t = now - p.startTime;
            const harmonic = p.amp * Math.sin(t * p.freq) * Math.exp(-t * p.decay);
            const dist = Math.abs(y - p.pluckPos);
            totalOffset += harmonic * Math.exp(-(dist * dist) / (2 * p.spread * p.spread));
          }
          const curX = str.base + totalOffset;
          if (isFirst) {
            ctx.moveTo(curX, y);
            isFirst = false;
          } else {
            ctx.lineTo(curX, y);
          }
        }

        const glowFactor = Math.min(maxVibe / 14, 1);
        ctx.strokeStyle =
          glowFactor > 0.05
            ? `rgba(255, 255, 255, ${0.28 + glowFactor * 0.55})`
            : baseLineColor;
        ctx.lineWidth = glowFactor > 0.05 ? 1 + glowFactor * 0.9 : 1;
        ctx.stroke();
      }

      animationFrameId = requestAnimationFrame(render);
    }

    animationFrameId = requestAnimationFrame(render);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none z-0"
    />
  );
}

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative z-20 w-screen left-1/2 -translate-x-1/2 bg-black text-slate-200 border-y border-white/10 scroll-mt-24 overflow-hidden"
    >
      {/* Interactive White Guitar String Grid */}
      <DarkGuitarGridCanvas />

      {/* Main Content Container */}
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-8 py-14 sm:py-20">
          {/* Section Title with Glowing Yellow-Amber Highlight */}
          <div className="mb-10 lg:mb-12">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white inline-block relative">
              <span className="relative z-10 inline-block">
                About Me
                <span
                  aria-hidden="true"
                  className="absolute -left-1 bottom-0.5 w-[104%] h-3 rounded-sm -z-10 -rotate-[0.8deg]"
                  style={{
                    background:
                      'linear-gradient(90deg, rgba(250, 204, 21, 0.92) 0%, rgba(234, 179, 8, 0.55) 100%)',
                    boxShadow: '0 0 18px rgba(250, 204, 21, 0.45)',
                  }}
                />
              </span>
            </h2>
          </div>

          {/* 3-Column Desktop Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Column 1: Left Bio Content (5 cols) */}
            <article className="lg:col-span-5 flex flex-col justify-between space-y-6 lg:pr-2">
              <div className="space-y-5 text-base sm:text-lg leading-relaxed text-zinc-300 font-normal">
                <p>
                  I'm a{' '}
                  <strong className="text-white font-semibold tracking-wide">
                    Computer Engineering Student
                  </strong>{' '}
                  at the{' '}
                  <strong className="text-zinc-100 font-medium">
                    University of Peradeniya
                  </strong>{' '}
                  who designs and develops{' '}
                  <strong className="text-white font-semibold">
                    AI-driven solutions and automation workflows
                  </strong>
                  . I focus on engineering practical software and tools that solve high-impact
                  problems and eliminate repetitive manual tasks.
                </p>
                <p>
                  Alongside software engineering, I create digital media and educational tech
                  content, cultivating a combined community of{' '}
                  <strong className="text-white font-semibold">
                    150K+ across Facebook and YouTube
                  </strong>
                  .
                </p>
              </div>

              {/* Cyan Handwritten Tagline */}
              <div className="pt-4 sm:pt-6">
                <p className="font-handwriting text-2xl sm:text-3xl text-cyan-400 tracking-wide leading-tight drop-shadow-md doodle-wobble inline-block cursor-default">
                  Automate the Repetitive
                  <br />
                  Scale the Creative{' '}
                  <span className="inline-block text-xl align-middle text-cyan-400">✦</span>
                </p>
              </div>
            </article>

            {/* Column 2: 2x2 Dark Glass Bento Stat Cards (4 cols) */}
            <div className="lg:col-span-4 relative">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Card 1: 2nd Year Student */}
                <div className="backdrop-blur-md bg-[#0e1724]/80 border border-emerald-500/20 hover:border-cyan-500/50 p-5 rounded-2xl flex flex-col justify-between min-h-[148px] shadow-lg shadow-cyan-950/20 transition-all duration-300 hover:-translate-y-1 group">
                  <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-3 group-hover:scale-105 transition-transform">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path d="M12 14l9-5-9-5-9 5 9 5z" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-sm sm:text-[15px] font-bold text-white tracking-tight">
                      2nd Year Student
                    </h3>
                    <p className="text-xs text-zinc-400 mt-1 leading-snug">
                      University of Peradeniya
                      <br />
                      <span className="text-cyan-300/80 font-mono text-[11px]">• Comp Eng</span>
                    </p>
                  </div>
                </div>

                {/* Card 2: AI & Automation */}
                <div className="backdrop-blur-md bg-[#1a1710]/80 border border-amber-500/25 hover:border-amber-500/50 p-5 rounded-2xl flex flex-col justify-between min-h-[148px] shadow-lg shadow-amber-950/20 transition-all duration-300 hover:-translate-y-1 group">
                  <div className="w-9 h-9 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 mb-3 group-hover:scale-105 transition-transform">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path d="M13 10V3L4 14h7v7l9-11h-7z" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-sm sm:text-[15px] font-bold text-white tracking-tight">
                      AI &amp; Automation
                    </h3>
                    <p className="text-xs text-zinc-400 mt-1 leading-snug">
                      Building efficient solutions with LLMs &amp; intelligent agents
                    </p>
                  </div>
                </div>

                {/* Card 3: Content Creator */}
                <div className="backdrop-blur-md bg-[#1a1811]/80 border border-yellow-500/25 hover:border-yellow-500/50 p-5 rounded-2xl flex flex-col justify-between min-h-[148px] shadow-lg shadow-yellow-950/20 transition-all duration-300 hover:-translate-y-1 group">
                  <div className="w-9 h-9 rounded-xl bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center text-yellow-400 mb-3 group-hover:scale-105 transition-transform">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-sm sm:text-[15px] font-bold text-white tracking-tight">
                      Content Creator
                    </h3>
                    <p className="text-xs text-zinc-400 mt-1 leading-snug">
                      225K+ Facebook • 10K+ YouTube Subscribers
                    </p>
                  </div>
                </div>

                {/* Card 4: Completed Projects */}
                <div className="backdrop-blur-md bg-[#0e1724]/80 border border-cyan-500/25 hover:border-cyan-500/50 p-5 rounded-2xl flex flex-col justify-between min-h-[148px] shadow-lg shadow-cyan-950/20 relative transition-all duration-300 hover:-translate-y-1 group">
                  <div className="w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 mb-3 group-hover:scale-105 transition-transform">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-sm sm:text-[15px] font-bold text-white tracking-tight">
                      Completed Projects
                    </h3>
                    <p className="text-xs text-zinc-400 mt-1 leading-snug">
                      5+ Completed Projects
                      <br />
                      <span className="text-cyan-300/80 font-mono text-[11px]">
                        • AI, Robotics &amp; Full-Stack
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Column 3: Right Quote with Wavy Underline (3 cols) */}
            <aside className="lg:col-span-3 flex flex-col justify-center items-start lg:pl-4 pt-4 lg:pt-12 doodle-wobble cursor-default">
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
