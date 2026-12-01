import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  AudioLines,
  Compass,
  Gauge,
  ListMusic,
  Maximize2,
  Mic,
  MousePointerClick,
  Palette,
  PictureInPicture2,
  SlidersHorizontal,
  Sparkles,
  Tv,
  User,
} from 'lucide-react';

interface LyrixProjectPageProps {
  onBack: () => void;
}

type ViewportMode = 'studio' | 'karaoke' | 'fullscreen';

const TECH_PILLS = [
  'Built-in YouTube Playback',
  'YouTube Music Integration',
  'Automatic Song Detection',
  'Floating Lyrics Overlay',
  'Full-Screen Lyric Modes',
  'Karaoke Word Highlighting',
  'Personalized Display Settings',
];

const MODE_CALLOUTS: Record<
  ViewportMode,
  {
    title: string;
    description: string;
  }
> = {
  studio: {
    title: 'Built-in YouTube Playback & YouTube Music Integration',
    description:
      'Stream tracks directly through built-in YouTube playback or connect with YouTube Music via the live extension. LYRIX automatically detects active songs and keeps your recent sessions, playlists, and synchronized lyrics in one studio.',
  },
  karaoke: {
    title: 'Real-Time Karaoke-Style Word Highlighting',
    description:
      'Follow every beat with precision word-level lyric highlighting over an adaptive blurred album-art backdrop, keeping you locked into fast verses and choruses.',
  },
  fullscreen: {
    title: 'Multiple Immersive Full-Screen Lyric Modes',
    description:
      'Switch between clean synchronized lyric lists and bold Live Lyric Impact typography views with upcoming stanza previews and instant seek-on-click controls.',
  },
};

const CAPABILITY_CARDS = [
  {
    module: 'MODULE 01',
    title: 'YouTube & YouTube Music Sync',
    description:
      'Listen to your favourite tracks through built-in YouTube playback or seamless YouTube Music integration with automatic song detection.',
    icon: Tv,
  },
  {
    module: 'MODULE 02',
    title: 'Karaoke-Style Word Highlighting',
    description:
      'Real-time word-by-word highlighting synced to the track timeline for an expressive, sing-along desktop experience.',
    icon: Mic,
  },
  {
    module: 'MODULE 03',
    title: 'Floating Lyrics Overlays',
    description:
      'Keep a sleek, customizable floating lyrics bar on top of your workspace while coding, studying, or browsing.',
    icon: PictureInPicture2,
  },
  {
    module: 'MODULE 04',
    title: 'Multiple Full-Screen Modes',
    description:
      'Transform your display into a visual lyrics stage with ambient album-art backdrops and high-impact typography modes.',
    icon: Sparkles,
  },
  {
    module: 'MODULE 05',
    title: 'Automatic Song Detection',
    description:
      'No manual searching needed — LYRIX automatically identifies the active track and loads synchronized lyrics in real time.',
    icon: Compass,
  },
  {
    module: 'MODULE 06',
    title: 'Personalized Display Settings',
    description:
      'Tailor typography, highlight colors, layout density, and overlay behavior to match your personal listening vibe.',
    icon: Palette,
  },
];

const UP_NEXT_STANZAS = [
  'Meri hoke hamesha hi rehna',
  'Kabhi na kehna alvida',
  'Aa alvida',
  'O na na',
];

const SPECTROGRAM_BARS = [
  'h-[30%] opacity-60',
  'h-[55%] opacity-75',
  'h-[85%]',
  'h-[95%] animate-pulse',
  'h-[100%] animate-pulse',
  'h-[75%]',
  'h-[60%] opacity-85',
  'h-[40%] opacity-65',
  'h-[88%]',
  'h-[98%]',
  'h-[65%]',
  'h-[45%] opacity-70',
  'h-[25%] opacity-45',
  'h-[70%]',
  'h-[85%]',
  'h-[90%]',
  'h-[50%] opacity-75',
  'h-[20%] opacity-40',
];

export default function LyrixProjectPage({ onBack }: LyrixProjectPageProps) {
  const [mode, setMode] = useState<ViewportMode>('fullscreen');
  const [activeQueueIdx, setActiveQueueIdx] = useState(0);
  const [activeNav, setActiveNav] = useState('overview');
  const [offsetCalibrated, setOffsetCalibrated] = useState(false);

  const activeCallout = MODE_CALLOUTS[mode];

  const scrollToSection = (sectionId: string, navKey: string) => {
    setActiveNav(navKey);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div
      className="min-h-screen bg-[#0b0b0d] text-[#e5e1e4] antialiased selection:bg-[#FF5500] selection:text-white flex flex-col justify-between relative z-20"
      style={{ fontFamily: "'Geist', 'Plus Jakarta Sans', sans-serif" }}
    >
      {/* Fixed Obsidian Top Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#08080A]/85 backdrop-blur-xl border-b border-white/5 shadow-[0_1px_8px_rgba(0,0,0,0.6)]">
        <div className="h-16 max-w-[1400px] mx-auto px-5 sm:px-10 flex items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={onBack}
              className="flex items-center gap-1.5 text-xs tracking-[0.06em] text-[#A1A1AA] hover:text-white transition-colors cursor-pointer"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
            >
              <ArrowLeft className="w-4 h-4" />
              <span>INDEX</span>
            </button>
            <span className="w-px h-3.5 bg-[#2e2e32]" />
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5 px-2 py-1 bg-[#141417] border border-white/5 rounded">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FF5500] animate-pulse" />
                <span
                  className="text-[11px] font-semibold uppercase text-white tracking-[0.12em]"
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                  LYRIX
                </span>
              </div>
              <span
                className="text-xs text-[#A1A1AA] hidden sm:inline"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                // CASE STUDY 04
              </span>
            </div>
          </div>

          <nav
            className="hidden md:flex items-center gap-2 text-xs tracking-[0.06em]"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
          >
            {[
              { key: 'overview', label: 'OVERVIEW', target: 'lyrix-overview' },
              { key: 'lyrics-engine', label: 'LYRICS ENGINE', target: 'lyrix-viewport' },
              { key: 'audio-architecture', label: 'AUDIO ARCHITECTURE', target: 'lyrix-capabilities' },
              { key: 'design-system', label: 'DESIGN SYSTEM', target: 'lyrix-precision' },
              { key: 'releases', label: 'RELEASES', target: 'lyrix-footer' },
            ].map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => scrollToSection(item.target, item.key)}
                className={`px-3 py-1.5 rounded transition-colors cursor-pointer ${
                  activeNav === item.key
                    ? 'bg-[#222226] text-white font-medium border border-white/5'
                    : 'text-[#A1A1AA] hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden lg:flex items-center gap-2 px-2.5 py-1 bg-[#08080A] border border-white/5 rounded">
              <div className="flex items-end gap-0.5 h-3">
                <span className="w-0.5 h-2 bg-[#FF5500] animate-pulse" />
                <span className="w-0.5 h-3 bg-[#FF6B00]" />
                <span className="w-0.5 h-1.5 bg-[#FF5500] animate-pulse" />
                <span className="w-0.5 h-2.5 bg-[#FF6B00]" />
              </div>
              <span
                className="text-[11px] text-[#A1A1AA]"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                v2.4 STABLE
              </span>
            </div>
            <button
              type="button"
              onClick={onBack}
              title="Back to Portfolio"
              className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-[#08080A] hover:bg-[#FF5500] transition-colors cursor-pointer"
            >
              <User className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="w-full pt-16 flex-1 max-w-[1400px] mx-auto px-5 sm:px-10">
        <div className="flex flex-col w-full pb-12">
          {/* Top Breadcrumb / Stage Signal */}
          <div
            id="lyrix-overview"
            className="flex flex-wrap items-center justify-between gap-4 py-6 mb-2 scroll-mt-20"
          >
            <div className="flex items-center gap-2.5 px-4 py-1.5 bg-[#141417] border border-white/5 rounded-full shadow-sm">
              <span className="w-2 h-2 rounded-full bg-[#FF5500] animate-pulse shadow-[0_0_8px_rgba(255,85,0,0.6)]" />
              <span
                className="text-[11px] font-semibold uppercase text-white tracking-[0.12em]"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                Featured Product Showcase
              </span>
            </div>
            <span
              className="text-lg text-[#A1A1AA] italic font-normal tracking-wide"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Feel Every Lyric Live ~
            </span>
          </div>

          {/* Hero Editorial Headline Block */}
          <section className="relative mb-12">
            <div className="space-y-4 max-w-5xl">
              <h1
                className="text-4xl sm:text-6xl lg:text-[5rem] font-bold text-white uppercase tracking-[-0.04em] leading-none"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                LYRIX <span className="text-[#A1A1AA] font-light">—</span> <br />
                <span>MUSIC </span>
                <span className="text-[#FF5500] drop-shadow-[0_0_24px_rgba(255,85,0,0.35)]">
                  PLAYER
                </span>{' '}
                <span className="text-[#A1A1AA] font-light">&amp;</span> LYRICS STUDIO
              </h1>

              <p className="text-base sm:text-lg text-[#e5e1e4] max-w-3xl pt-2 leading-relaxed">
                A modern desktop music experience that brings music playback and real-time synchronized lyrics together. Listen to your favourite tracks through built-in YouTube playback or YouTube Music integration, while LYRIX automatically detects songs and displays synchronized lyrics in a beautiful, immersive interface.
              </p>

              <p className="text-sm sm:text-[15px] text-[#A1A1AA] max-w-2xl leading-relaxed">
                Customize your listening experience with floating lyrics overlays, multiple full-screen lyric modes, karaoke-style word highlighting, and personalized display settings.
              </p>
            </div>

            {/* Interactive Metadata Tech Pills */}
            <div className="flex flex-wrap items-center gap-2 pt-6">
              {TECH_PILLS.map((pill) => (
                <div
                  key={pill}
                  className="px-4 py-2 bg-[#141417] border border-white/5 hover:border-[#FF5500]/40 hover:bg-[#19191d] transition-all rounded-full text-[#e5e1e4] text-xs flex items-center gap-2"
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FF5500]" />
                  <span>{pill}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Interactive Interface & Lyric Modes Showcase */}
          <section
            id="lyrix-viewport"
            className="w-full bg-[#141417] border border-white/5 rounded-xl p-4 sm:p-8 lg:p-10 shadow-2xl mb-12 space-y-6 scroll-mt-20"
          >
            {/* Header with Segmented Switcher */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span
                    className="text-xs text-[#FF5500] uppercase tracking-widest font-semibold"
                    style={{ fontFamily: "'JetBrains Mono', monospace" }}
                  >
                    // VIEWPORT RUNTIME
                  </span>
                </div>
                <h2
                  className="text-2xl sm:text-[2rem] font-semibold text-white uppercase tracking-[-0.02em]"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  Interface &amp; Lyric Modes
                </h2>
                <p className="text-sm sm:text-[15px] text-[#A1A1AA] mt-1">
                  Switch between views to explore how LYRIX adapts to how you listen.
                </p>
              </div>

              {/* Segmented View Toggles */}
              <div className="flex flex-wrap p-1 bg-[#08080A] border border-white/5 rounded-full self-start lg:self-auto shadow-inner gap-1">
                <button
                  type="button"
                  onClick={() => setMode('studio')}
                  className={`px-4 py-2 rounded-full text-xs transition-all cursor-pointer ${
                    mode === 'studio'
                      ? 'bg-[#FF5500] text-[#08080A] font-bold shadow-[0_0_15px_rgba(255,85,0,0.4)]'
                      : 'text-[#A1A1AA] hover:text-white'
                  }`}
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                  YouTube Music &amp; Studio
                </button>
                <button
                  type="button"
                  onClick={() => setMode('karaoke')}
                  className={`px-4 py-2 rounded-full text-xs transition-all cursor-pointer ${
                    mode === 'karaoke'
                      ? 'bg-[#FF5500] text-[#08080A] font-bold shadow-[0_0_15px_rgba(255,85,0,0.4)]'
                      : 'text-[#A1A1AA] hover:text-white'
                  }`}
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                  Karaoke Sync
                </button>
                <button
                  type="button"
                  onClick={() => setMode('fullscreen')}
                  className={`px-4 py-2 rounded-full text-xs transition-all cursor-pointer ${
                    mode === 'fullscreen'
                      ? 'bg-[#FF5500] text-[#08080A] font-bold shadow-[0_0_15px_rgba(255,85,0,0.4)]'
                      : 'text-[#A1A1AA] hover:text-white'
                  }`}
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                  Full-Screen View
                </button>
              </div>
            </div>

            {/* Viewport Stage */}
            {mode === 'fullscreen' ? (
              <div className="relative w-full min-h-[460px] bg-[#08080A] border border-white/5 rounded-lg overflow-hidden flex flex-col justify-between p-5 sm:p-8 lg:p-10 shadow-2xl">
                {/* Ambient Lighting Orbs behind lyrics */}
                <div className="absolute -top-24 left-1/3 w-96 h-96 bg-[#FF5500]/15 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute bottom-0 right-1/4 w-[500px] h-64 bg-[#FF6B00]/10 rounded-full blur-3xl pointer-events-none" />

                {/* Top Overlay Meta Bar */}
                <div className="relative z-10 flex items-center justify-between w-full">
                  <div className="flex items-center gap-4">
                    <div
                      className="flex items-center gap-2 px-3 py-1 bg-[#141417]/90 border border-white/10 backdrop-blur rounded text-xs text-white"
                      style={{ fontFamily: "'JetBrains Mono', monospace" }}
                    >
                      <span className="w-2 h-2 rounded-full bg-[#FF5500] animate-ping" />
                      <span>LIVE LYRIC IMPACT • 2:58</span>
                    </div>
                    <span
                      className="hidden sm:inline text-xs text-[#A1A1AA]"
                      style={{ fontFamily: "'JetBrains Mono', monospace" }}
                    >
                      DSP ENGINE: 48kHz / 24-BIT STEM
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div
                      className="px-2.5 py-1 bg-[#1c1c20] border border-white/5 rounded text-white text-xs flex items-center gap-1.5"
                      style={{ fontFamily: "'JetBrains Mono', monospace" }}
                    >
                      <Gauge className="w-4 h-4 text-[#FF5500]" />
                      <span>1.0x</span>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-[#1c1c20] border border-white/5 flex items-center justify-center text-white hover:text-[#FF5500] transition-colors cursor-pointer">
                      <Maximize2 className="w-4 h-4" />
                    </div>
                  </div>
                </div>

                {/* Main Stage Grid: Album Art & Live Kinetic Lyric Wall */}
                <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center my-auto w-full py-6">
                  {/* Album Art Pod (Left 4 cols) */}
                  <div className="lg:col-span-4 flex flex-row lg:flex-col items-center lg:items-start gap-4">
                    <div className="relative group w-28 h-28 sm:w-44 sm:h-44 md:w-56 md:h-56 rounded-lg overflow-hidden bg-[#141417] border border-white/10 shrink-0 shadow-2xl">
                      <img
                        alt="Janam Janam Dilwale album cover"
                        src="/assets/lyrix/fullscreen-view.jpg"
                        className="w-full h-full object-cover object-left transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#08080A]/90 via-transparent to-transparent" />
                      <div
                        className="absolute bottom-2 left-2 right-2 flex items-center justify-between text-white text-[10px]"
                        style={{ fontFamily: "'JetBrains Mono', monospace" }}
                      >
                        <span className="px-1.5 py-0.5 bg-[#08080A]/90 border border-white/10 rounded">
                          HI-RES
                        </span>
                        <AudioLines className="w-4 h-4 text-[#FF5500]" />
                      </div>
                    </div>
                    <div className="space-y-1">
                      <div
                        className="text-lg font-semibold text-white"
                        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                      >
                        Janam Janam
                      </div>
                      <p className="text-[13px] text-[#A1A1AA]">
                        Pritam, Arijit Singh, &amp; Antara Mitra
                      </p>
                      <div
                        className="flex items-center gap-2 pt-1 text-xs text-[#A1A1AA]"
                        style={{ fontFamily: "'JetBrains Mono', monospace" }}
                      >
                        <span className="px-2 py-0.5 bg-[#19191d] border border-white/5 rounded text-white text-[11px]">
                          Dilwale (OST)
                        </span>
                        <span>• 2015</span>
                      </div>
                    </div>
                  </div>

                  {/* Dynamic Kinetic Karaoke Display (Center 5 cols) */}
                  <div className="lg:col-span-5 flex flex-col justify-center items-center lg:items-start space-y-4 text-center lg:text-left">
                    <div
                      className="flex items-center gap-1.5 text-[11px] font-semibold uppercase text-[#FF5500] tracking-[0.12em]"
                      style={{ fontFamily: "'JetBrains Mono', monospace" }}
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#FF5500] shadow-[0_0_6px_rgba(255,85,0,0.8)]" />
                      ACTIVE PHRASE CHUNK
                    </div>

                    <div className="space-y-2 select-none">
                      <div
                        className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-white uppercase"
                        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                      >
                        Meri Duaaon
                      </div>
                      <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 pt-1">
                        <span className="px-3 py-1 rounded bg-[#1c1c20] border border-white/10 text-white text-base font-semibold tracking-wide">
                          SE
                        </span>
                        <span className="px-3.5 py-1 rounded bg-[#FF5500] text-[#08080A] text-base font-bold tracking-wide shadow-[0_0_20px_rgba(255,85,0,0.5)] scale-105">
                          AATI
                        </span>
                        <span className="px-3 py-1 rounded bg-[#1c1c20] border border-white/10 text-white text-base font-semibold tracking-wide">
                          HAI
                        </span>
                        <span className="px-3 py-1 rounded bg-[#1c1c20] border border-white/10 text-white text-base font-semibold tracking-wide">
                          BAS
                        </span>
                        <span className="px-3 py-1 rounded bg-[#1c1c20] border border-white/10 text-white text-base font-semibold tracking-wide">
                          YE
                        </span>
                      </div>
                      <div
                        className="text-2xl sm:text-[2rem] font-semibold text-[#A1A1AA]/80 tracking-[-0.02em] pt-1"
                        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                      >
                        Sadaa
                      </div>
                    </div>
                  </div>

                  {/* Teleprompter / Up Next Lyric Column (Right 3 cols) */}
                  <div className="hidden lg:flex lg:col-span-3 flex-col justify-center bg-[#141417]/80 border border-white/5 backdrop-blur p-4 rounded-lg space-y-2">
                    <div
                      className="flex items-center justify-between pb-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#A1A1AA]"
                      style={{ fontFamily: "'JetBrains Mono', monospace" }}
                    >
                      <span>UP NEXT QUEUE</span>
                      <ListMusic className="w-3.5 h-3.5 text-[#FF5500]" />
                    </div>
                    <div className="space-y-2 text-[13px]">
                      {UP_NEXT_STANZAS.map((line, idx) => (
                        <button
                          key={line}
                          type="button"
                          onClick={() => setActiveQueueIdx(idx)}
                          className={`w-full text-left p-2 rounded transition-colors cursor-pointer ${
                            activeQueueIdx === idx
                              ? 'bg-[#202024] border border-[#FF5500]/25 text-white font-medium'
                              : 'text-[#A1A1AA] hover:text-white'
                          }`}
                        >
                          {line}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Bottom Audio Transport & Interactive Micro-cue */}
                <div className="relative z-10 flex flex-col sm:flex-row items-center justify-between gap-2 pt-4">
                  <div
                    className="flex items-center gap-2 text-xs text-[#A1A1AA]"
                    style={{ fontFamily: "'JetBrains Mono', monospace" }}
                  >
                    <MousePointerClick className="w-4 h-4 text-[#FF5500]" />
                    <span>Click any upcoming stanza to seek • Press Space to pause</span>
                  </div>
                  <div
                    className="w-full sm:w-auto flex items-center gap-4 text-xs"
                    style={{ fontFamily: "'JetBrains Mono', monospace" }}
                  >
                    <span className="text-white">02:58</span>
                    <div className="w-48 sm:w-64 h-1.5 bg-[#222226] rounded-full overflow-hidden relative">
                      <div className="h-full bg-gradient-to-r from-[#FF6B00] to-[#FF5500] shadow-[0_0_8px_rgba(255,85,0,0.6)] rounded-full w-[68%]" />
                    </div>
                    <span className="text-[#A1A1AA]">04:22</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="relative w-full bg-[#08080A] border border-white/5 rounded-lg overflow-hidden shadow-2xl">
                <img
                  src={
                    mode === 'studio'
                      ? '/assets/lyrix/youtube-music.jpg'
                      : '/assets/lyrix/karaoke-sync.jpg'
                  }
                  alt={
                    mode === 'studio'
                      ? 'LYRIX Studio Player with YouTube Music integration'
                      : 'LYRIX Karaoke Sync word highlighting'
                  }
                  className="w-full h-auto max-h-[620px] object-contain mx-auto"
                />
                <span
                  className="absolute top-4 right-4 px-3 py-1 rounded bg-[#141417]/90 border border-white/10 text-white text-xs"
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                  {mode === 'studio' ? 'YOUTUBE MUSIC & STUDIO' : 'KARAOKE SYNC'}
                </span>
              </div>
            )}

            {/* Mode Descriptive Feature Callout */}
            <div className="p-5 sm:p-6 bg-[#0b0b0d] border border-white/5 rounded-lg flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#FF5500] shadow-[0_0_6px_rgba(255,85,0,0.8)]" />
                  <h3
                    className="text-lg font-medium text-white"
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    {activeCallout.title}
                  </h3>
                </div>
                <p className="text-sm sm:text-[15px] text-[#A1A1AA] max-w-4xl">
                  {activeCallout.description}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setOffsetCalibrated((prev) => !prev)}
                  className={`px-4 py-2 border text-xs rounded transition-colors flex items-center gap-2 cursor-pointer ${
                    offsetCalibrated
                      ? 'bg-[#FF5500]/15 border-[#FF5500]/50 text-[#FF5500]'
                      : 'bg-[#202024] hover:bg-[#28282e] border-white/5 text-white'
                  }`}
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                  <SlidersHorizontal className="w-4 h-4 text-[#FF5500]" />
                  <span>{offsetCalibrated ? 'OFFSET: +0.00ms' : 'CALIBRATE OFFSET'}</span>
                </button>
              </div>
            </div>
          </section>

          {/* Key Features & Capabilities Bento Grid */}
          <section id="lyrix-capabilities" className="space-y-6 mb-12 scroll-mt-20">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span
                  className="text-xs text-[#FF5500] uppercase tracking-wider font-semibold"
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                  // CAPABILITY MATRIX
                </span>
              </div>
              <h2
                className="text-3xl sm:text-5xl font-semibold text-white uppercase tracking-[-0.03em]"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                Key Features &amp; Capabilities
              </h2>
              <p className="text-sm sm:text-[15px] text-[#A1A1AA]">
                Designed for listeners who want both effortless playback and expressive lyrics.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {CAPABILITY_CARDS.map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.module}
                    className="group bg-[#141417] border border-white/5 hover:border-[#FF5500]/40 hover:bg-[#19191d] transition-all duration-300 p-6 rounded-xl flex flex-col justify-between space-y-4 shadow-md"
                  >
                    <div className="space-y-4">
                      <div className="w-12 h-12 rounded-lg bg-[#FF5500]/10 border border-[#FF5500]/20 flex items-center justify-center text-[#FF5500] group-hover:bg-[#FF5500] group-hover:text-[#08080A] transition-colors shadow-sm">
                        <Icon className="w-6 h-6" />
                      </div>
                      <div className="space-y-2">
                        <h3
                          className="text-lg font-semibold text-white group-hover:text-[#FF5500] transition-colors"
                          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                        >
                          {card.title}
                        </h3>
                        <p className="text-sm sm:text-[15px] text-[#A1A1AA] leading-relaxed">
                          {card.description}
                        </p>
                      </div>
                    </div>
                    <div
                      className="pt-2 flex items-center justify-between text-xs text-[#A1A1AA]"
                      style={{ fontFamily: "'JetBrains Mono', monospace" }}
                    >
                      <span>{card.module}</span>
                      <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity text-[#FF5500]" />
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Live Audio Waveform & Stem Architecture Sub-Section */}
          <section
            id="lyrix-precision"
            className="p-6 bg-[#141417] border border-white/5 rounded-xl mb-12 flex flex-col md:flex-row items-center justify-between gap-6 shadow-lg scroll-mt-20"
          >
            <div className="space-y-2 max-w-xl">
              <div
                className="flex items-center gap-2 text-xs text-[#FF5500]"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                <AudioLines className="w-4 h-4" />
                <span>LATENCY-FREE WORD ALIGNMENT</span>
              </div>
              <h4
                className="text-2xl font-semibold text-white tracking-[-0.01em]"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                Sub-Millisecond Syllable Precision
              </h4>
              <p className="text-[13px] text-[#A1A1AA] leading-relaxed">
                LYRIX utilizes real-time timeline alignment and word-level cue mapping to guarantee synchronization accuracy across dynamic tempo variations and live YouTube / YouTube Music streams.
              </p>
            </div>

            {/* Inline Audio Spectrogram Visualization */}
            <div className="w-full md:w-80 h-24 bg-[#08080A] border border-white/5 rounded-lg p-2.5 flex items-end justify-between gap-1">
              {SPECTROGRAM_BARS.map((barClass, i) => (
                <div
                  key={i}
                  className={`w-1.5 bg-gradient-to-t from-[#FF3300] to-[#FF9F1C] rounded-full ${barClass}`}
                />
              ))}
            </div>
          </section>

          {/* Editorial Portfolio Callout Footer Banner */}
          <section className="w-full bg-[#141417] border border-white/5 rounded-xl p-6 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
            <div className="space-y-1 text-center md:text-left">
              <h3
                className="text-2xl sm:text-[2rem] text-white uppercase font-bold tracking-tight"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                Want to see more projects?
              </h3>
              <p className="text-sm sm:text-[15px] text-[#A1A1AA] max-w-xl">
                Head back to explore my engineering prototypes, AI experiments, and content work.
              </p>
            </div>
            <button
              type="button"
              onClick={onBack}
              className="px-8 py-3.5 bg-[#FF5500] hover:bg-[#FF6B00] text-[#08080A] font-bold rounded-full shadow-[0_0_24px_rgba(255,85,0,0.4)] transition-all duration-200 flex items-center gap-2 shrink-0 group cursor-pointer"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              <ArrowLeft className="w-5 h-5 transition-transform group-hover:-translate-x-1" />
              <span>Back to Portfolio</span>
            </button>
          </section>
        </div>
      </main>

      {/* Obsidian Footer */}
      <footer
        id="lyrix-footer"
        className="w-full bg-[#08080A] border-t border-white/5 pt-10 pb-6 shadow-[0_-1px_8px_rgba(0,0,0,0.5)] mt-8"
      >
        <div className="max-w-[1400px] mx-auto px-5 sm:px-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10">
            <div className="md:col-span-5 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-[#FF5500] shadow-[0_0_6px_rgba(255,85,0,0.8)]" />
                  <span
                    className="text-lg uppercase tracking-tight text-white font-semibold"
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    LYRIX STUDIO
                  </span>
                </div>
                <p className="text-[13px] text-[#A1A1AA] max-w-sm">
                  A modern desktop music experience engineered for real-time word-level lyric synchronization, YouTube Music integration, and spatial typography.
                </p>
              </div>
              <div
                className="flex items-center gap-2 text-xs text-[#A1A1AA]"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                <span className="w-2 h-2 rounded-full bg-[#FF5500] animate-ping" />
                <span>YOUTUBE &amp; YT MUSIC SYNC ENGINE ACTIVE</span>
              </div>
            </div>

            <div className="md:col-span-3 space-y-2">
              <span
                className="text-[11px] font-semibold text-white tracking-[0.12em] uppercase block"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                STUDIO ARTIFACTS
              </span>
              <ul
                className="space-y-1.5 text-xs text-[#A1A1AA]"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                <li className="hover:text-white transition-colors">01. Kinetic Typography</li>
                <li className="hover:text-white transition-colors">02. Karaoke Word Sync</li>
                <li className="hover:text-white transition-colors">03. Floating Lyrics Overlay</li>
                <li className="hover:text-white transition-colors">04. Full-Screen Lyric Modes</li>
              </ul>
            </div>

            <div className="md:col-span-4 space-y-2">
              <span
                className="text-[11px] font-semibold text-white tracking-[0.12em] uppercase block"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                PROJECT METADATA
              </span>
              <div
                className="grid grid-cols-2 gap-3 text-xs"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                <div className="bg-[#141417] border border-white/5 p-2.5 rounded">
                  <div className="text-[#A1A1AA]">PLATFORM</div>
                  <div className="text-white font-semibold mt-1">DESKTOP APP</div>
                </div>
                <div className="bg-[#141417] border border-white/5 p-2.5 rounded">
                  <div className="text-[#A1A1AA]">INTEGRATION</div>
                  <div className="text-white font-semibold mt-1">YT / YT MUSIC</div>
                </div>
                <div className="bg-[#141417] border border-white/5 p-2.5 rounded">
                  <div className="text-[#A1A1AA]">CREATOR</div>
                  <div className="text-white font-semibold mt-1">RANUSHYT</div>
                </div>
                <div className="bg-[#141417] border border-white/5 p-2.5 rounded">
                  <div className="text-[#A1A1AA]">MODE</div>
                  <div className="text-white font-semibold mt-1">LIVE LYRICS</div>
                </div>
              </div>
            </div>
          </div>

          <div
            className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A1A1AA] border-t border-white/5"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
          >
            <div className="flex items-center gap-4">
              <span>© 2026 LYRIX STUDIO</span>
              <span>MUSIC PLAYER &amp; LYRICS STUDIO</span>
            </div>
            <button
              type="button"
              onClick={onBack}
              className="hover:text-white cursor-pointer transition-colors"
            >
              RETURN TO PORTFOLIO →
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
