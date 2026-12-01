import { useState } from 'react';
import {
  ArrowDownToLine,
  ArrowLeft,
  ArrowRight,
  AudioLines,
  Compass,
  Cpu,
  ExternalLink,
  Layers,
  Mic,
  Moon,
  Palette,
  PictureInPicture2,
  Play,
  SlidersHorizontal,
  Sparkles,
  Sun,
  Tv,
  Wrench,
} from 'lucide-react';

interface LyrixProjectPageProps {
  onBack: () => void;
}

type ViewportMode = 'studio' | 'karaoke' | 'fullscreen';
type FullscreenStyle = 'standard' | 'kinetic-pop' | 'focus-word' | 'kinetic-poster';

const FULLSCREEN_STYLES: Record<
  FullscreenStyle,
  {
    label: string;
    image: string;
    alt: string;
  }
> = {
  standard: {
    label: 'Standard',
    image: '/assets/lyrix/fullscreen-standard.jpg',
    alt: 'LYRIX Full-Screen Standard mode screenshot',
  },
  'kinetic-pop': {
    label: 'Kinetic Pop',
    image: '/assets/lyrix/fullscreen-kinetic-pop.jpg',
    alt: 'LYRIX Full-Screen Kinetic Pop mode screenshot',
  },
  'focus-word': {
    label: 'Focus Word',
    image: '/assets/lyrix/fullscreen-focus-word.jpg',
    alt: 'LYRIX Full-Screen Focus Word mode screenshot',
  },
  'kinetic-poster': {
    label: 'Kinetic Poster',
    image: '/assets/lyrix/fullscreen-kinetic-poster.jpg',
    alt: 'LYRIX Full-Screen Kinetic Poster mode screenshot',
  },
};

const GITHUB_URL = 'https://github.com/RanushYT/lyra';
const DOWNLOAD_URL = 'https://github.com/RanushYT/lyra/releases';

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
      'Stream tracks directly through the built-in YouTube player or connect YouTube Music via the Chrome extension. LYRIX automatically detects active songs and keeps your queue, playlists, and synchronized lyrics in one place.',
  },
  karaoke: {
    title: 'Word-Level Karaoke Highlighting',
    description:
      'Follow every beat with word-by-word and syllable-level lyric highlighting over an adaptive blurred album-art backdrop.',
  },
  fullscreen: {
    title: '4 Full-Screen Modes: Standard, Kinetic Pop, Focus Word & Kinetic Poster',
    description:
      'Switch between Standard, Kinetic Pop, Focus Word, and Kinetic Poster views with upcoming stanza previews and instant seek-on-click controls.',
  },
};

const CAPABILITY_CARDS = [
  {
    module: 'MODULE 01',
    title: 'YouTube & YouTube Music Sync',
    description:
      'Listen through built-in YouTube playback or the Chrome extension for YouTube Music with automatic song detection and YouTube playlist import.',
    icon: Tv,
  },
  {
    module: 'MODULE 02',
    title: 'Karaoke-Style Word Highlighting',
    description:
      'Real-time word-level and syllable-level highlighting mapped to the playback timeline for an expressive sing-along experience.',
    icon: Mic,
  },
  {
    module: 'MODULE 03',
    title: 'Floating Lyrics Overlays',
    description:
      '3 overlay modes (Compact, Expanded, Karaoke) with 7 animation styles, multi-monitor support, click-through mode, and a glass effect.',
    icon: PictureInPicture2,
  },
  {
    module: 'MODULE 04',
    title: '4 Full-Screen Lyric Modes',
    description:
      'Transform your display with Standard, Kinetic Pop, Focus Word, and Kinetic Poster modes backed by ambient album-art lighting.',
    icon: Sparkles,
  },
  {
    module: 'MODULE 05',
    title: 'Desktop Power Features',
    description:
      'Built for Windows with system tray controls, global shortcuts, queue management (Play Next / Add to Queue), and Discord status.',
    icon: Compass,
  },
  {
    module: 'MODULE 06',
    title: 'Personalized Display Settings',
    description:
      'Switch between dark and light themes and customize typography, highlight colors, layout density, and overlay behavior.',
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

const TECH_STACK = [
  'Electron',
  'React',
  'TypeScript',
  'Vite',
  'Framer Motion',
  'WebSocket',
  'Chrome Extension (Manifest V3)',
];

const CHALLENGES = [
  {
    label: 'CHALLENGE 01',
    problem: 'The player froze because React StrictMode destroyed the PlaybackManager on double-mount.',
    solution: 'Fixed with an ensureManager() helper that safely re-initializes or reuses the active manager instance.',
  },
  {
    label: 'CHALLENGE 02',
    problem: 'The Chrome extension took control while the built-in YouTube player was paused.',
    solution: 'Fixed with source priority logic (Priority 1: Built-in Player, Priority 2: Chrome Extension).',
  },
  {
    label: 'CHALLENGE 03',
    problem: 'Play/pause icons across the Now Playing bar, overlay, and full-screen view went out of sync.',
    solution: 'Fixed with a unified stateChanged event broadcast from the Electron main process.',
  },
  {
    label: 'CHALLENGE 04',
    problem: 'Plain unsynced lyrics could not scroll cleanly when no timestamps were available.',
    solution: 'Added a dedicated scrollable plain-lyrics view with smooth manual navigation.',
  },
];

const RELEASE_ITEMS = [
  {
    tag: 'LATEST',
    title: 'Playlist Auto-Next & Queue Controls',
    details: 'Added automatic next-track playback for playlists plus Play Next and Add to Queue actions.',
  },
  {
    tag: 'DASHBOARD',
    title: 'Live Home Dashboard',
    details: 'Real-time Now Playing summary, active sync status, and quick-jump recent sessions.',
  },
  {
    tag: 'VISUALS',
    title: 'Dynamic Background & Audio Visualizer',
    details: 'Adaptive album-art ambient backdrops paired with a live audio visualizer.',
  },
];

export default function LyrixProjectPage({ onBack }: LyrixProjectPageProps) {
  const [mode, setMode] = useState<ViewportMode>('studio');
  const [karaokeTheme, setKaraokeTheme] = useState<'dark' | 'light'>('dark');
  const [fullscreenStyle, setFullscreenStyle] = useState<FullscreenStyle>('standard');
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
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#08080A]/90 backdrop-blur-xl border-b border-white/10 shadow-[0_1px_8px_rgba(0,0,0,0.6)]">
        <div className="h-16 max-w-[1400px] mx-auto px-4 sm:px-10 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 sm:gap-5 shrink-0">
            <button
              type="button"
              onClick={onBack}
              className="flex items-center gap-1.5 text-xs sm:text-sm tracking-[0.06em] text-[#D4D4D8] hover:text-white transition-colors cursor-pointer"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
            >
              <ArrowLeft className="w-4 h-4" />
              <span>INDEX</span>
            </button>
            <span className="w-px h-3.5 bg-[#3F3F46]" />
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5 px-2.5 py-1 bg-[#141417] border border-white/10 rounded">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FF5500] animate-pulse" />
                <span
                  className="text-xs font-semibold uppercase text-white tracking-[0.12em]"
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                  LYRIX
                </span>
              </div>
              <span
                className="text-xs text-[#D4D4D8] hidden sm:inline"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                // CASE STUDY
              </span>
            </div>
          </div>

          <nav
            className="hidden md:flex items-center gap-1.5 text-xs tracking-[0.06em]"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
          >
            {[
              { key: 'overview', label: 'OVERVIEW', target: 'lyrix-overview' },
              { key: 'lyrics-engine', label: 'LYRICS ENGINE', target: 'lyrix-engine' },
              { key: 'audio-architecture', label: 'AUDIO ARCHITECTURE', target: 'lyrix-architecture' },
              { key: 'design-system', label: 'DESIGN SYSTEM', target: 'lyrix-design-system' },
              { key: 'releases', label: 'RELEASES', target: 'lyrix-releases' },
            ].map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => scrollToSection(item.target, item.key)}
                className={`px-3 py-1.5 rounded transition-colors cursor-pointer ${
                  activeNav === item.key
                    ? 'bg-[#222226] text-white font-medium border border-white/10'
                    : 'text-[#D4D4D8] hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <span
              className="hidden lg:inline-block text-xs text-[#D4D4D8] px-2.5 py-1 bg-[#141417] border border-white/10 rounded"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
            >
              WINDOWS DESKTOP APP
            </span>
          </div>
        </div>

        {/* Mobile Section Nav Strip */}
        <div
          className="md:hidden flex items-center gap-2 overflow-x-auto px-4 py-2 border-t border-white/5 text-xs"
          style={{ fontFamily: "'JetBrains Mono', monospace" }}
        >
          {[
            { key: 'overview', label: 'OVERVIEW', target: 'lyrix-overview' },
            { key: 'lyrics-engine', label: 'LYRICS ENGINE', target: 'lyrix-engine' },
            { key: 'audio-architecture', label: 'ARCHITECTURE', target: 'lyrix-architecture' },
            { key: 'design-system', label: 'DESIGN SYSTEM', target: 'lyrix-design-system' },
            { key: 'releases', label: 'RELEASES', target: 'lyrix-releases' },
          ].map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => scrollToSection(item.target, item.key)}
              className={`px-3 py-1 rounded whitespace-nowrap shrink-0 cursor-pointer ${
                activeNav === item.key
                  ? 'bg-[#FF5500] text-[#08080A] font-semibold'
                  : 'bg-[#141417] text-[#D4D4D8] border border-white/10'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </header>

      {/* Main Content */}
      <main className="w-full pt-28 md:pt-16 flex-1 max-w-[1400px] mx-auto px-4 sm:px-10">
        <div className="flex flex-col w-full pb-12">
          {/* Top Breadcrumb / Stage Signal */}
          <div
            id="lyrix-overview"
            className="flex flex-wrap items-center justify-between gap-4 py-6 mb-2 scroll-mt-28 md:scroll-mt-20"
          >
            <div className="flex items-center gap-2.5 px-4 py-1.5 bg-[#141417] border border-white/10 rounded-full shadow-sm">
              <span className="w-2 h-2 rounded-full bg-[#FF5500] animate-pulse shadow-[0_0_8px_rgba(255,85,0,0.6)]" />
              <span
                className="text-xs font-semibold uppercase text-white tracking-[0.12em]"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                Windows Desktop App
              </span>
            </div>
            <span
              className="text-base sm:text-lg text-[#D4D4D8] italic font-normal tracking-wide"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Feel Every Lyric Live ~
            </span>
          </div>

          {/* Hero Editorial Headline Block */}
          <section className="relative mb-10">
            <div className="space-y-4 max-w-5xl">
              <h1
                className="text-4xl sm:text-6xl lg:text-[5rem] font-bold text-white uppercase tracking-[-0.04em] leading-none"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                LYRIX <span className="text-[#D4D4D8] font-light">—</span> <br />
                <span>MUSIC </span>
                <span className="text-[#FF5500] drop-shadow-[0_0_24px_rgba(255,85,0,0.35)]">
                  PLAYER
                </span>{' '}
                <span className="text-[#D4D4D8] font-light">&amp;</span> LYRICS STUDIO
              </h1>

              <p className="text-base sm:text-lg text-[#F4F4F5] max-w-3xl pt-2 leading-relaxed">
                A modern Windows desktop music experience that brings music playback and real-time synchronized lyrics together. Listen to your favourite tracks through built-in YouTube playback or YouTube Music integration, while LYRIX automatically detects songs and displays synchronized lyrics in a beautiful, immersive interface.
              </p>

              <p className="text-sm sm:text-base text-[#D4D4D8] max-w-2xl leading-relaxed">
                Customize your listening experience with floating lyrics overlays, multiple full-screen lyric modes, karaoke-style word highlighting, and personalized display settings.
              </p>
            </div>

            {/* Hero Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-6">
              <a
                href={DOWNLOAD_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#FF5500] hover:bg-[#FF6B00] text-[#08080A] font-bold text-sm sm:text-base shadow-[0_0_24px_rgba(255,85,0,0.35)] transition-all"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                <ArrowDownToLine className="w-4 h-4" />
                <span>Download for Windows</span>
              </a>

              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#141417] hover:bg-[#222226] text-white border border-white/15 hover:border-[#FF5500]/50 font-semibold text-sm sm:text-base transition-all"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                <span>View on GitHub</span>
                <ExternalLink className="w-4 h-4 text-[#FF5500]" />
              </a>
            </div>
          </section>

          {/* My Role / Problem / Result */}
          <section className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
            <div className="bg-[#141417] border border-white/10 rounded-xl p-5 sm:p-6 space-y-2">
              <span
                className="text-xs font-semibold text-[#FF5500] tracking-wider uppercase"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                MY ROLE
              </span>
              <p className="text-sm sm:text-base text-[#F4F4F5] leading-relaxed">
                Solo designer and developer — built end-to-end across Electron, React, TypeScript, and the Chrome extension.
              </p>
            </div>

            <div className="bg-[#141417] border border-white/10 rounded-xl p-5 sm:p-6 space-y-2">
              <span
                className="text-xs font-semibold text-[#FF5500] tracking-wider uppercase"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                THE PROBLEM
              </span>
              <p className="text-sm sm:text-base text-[#F4F4F5] leading-relaxed">
                Music players and lyrics tools are separate, so lyrics are hard to follow while working or switching tracks.
              </p>
            </div>

            <div className="bg-[#141417] border border-white/10 rounded-xl p-5 sm:p-6 space-y-2">
              <span
                className="text-xs font-semibold text-[#FF5500] tracking-wider uppercase"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                THE RESULT
              </span>
              <p className="text-sm sm:text-base text-[#F4F4F5] leading-relaxed">
                One unified desktop app with synced lyrics, a floating overlay, and 4 immersive full-screen modes.
              </p>
            </div>
          </section>

          {/* Interactive Interface & Lyric Modes Showcase */}
          <section className="w-full bg-[#141417] border border-white/10 rounded-xl p-4 sm:p-8 lg:p-10 shadow-2xl mb-12 space-y-6">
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
                <p className="text-sm sm:text-base text-[#D4D4D8] mt-1">
                  Switch between views to explore how LYRIX adapts to how you listen.
                </p>
              </div>

              {/* Segmented View Toggles */}
              <div className="flex flex-wrap p-1 bg-[#08080A] border border-white/10 rounded-full self-start lg:self-auto shadow-inner gap-1">
                <button
                  type="button"
                  onClick={() => setMode('studio')}
                  className={`px-3.5 sm:px-4 py-2 rounded-full text-xs transition-all cursor-pointer ${
                    mode === 'studio'
                      ? 'bg-[#FF5500] text-[#08080A] font-bold shadow-[0_0_15px_rgba(255,85,0,0.4)]'
                      : 'text-[#D4D4D8] hover:text-white'
                  }`}
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                  YouTube Music &amp; Studio
                </button>
                <button
                  type="button"
                  onClick={() => setMode('karaoke')}
                  className={`px-3.5 sm:px-4 py-2 rounded-full text-xs transition-all cursor-pointer ${
                    mode === 'karaoke'
                      ? 'bg-[#FF5500] text-[#08080A] font-bold shadow-[0_0_15px_rgba(255,85,0,0.4)]'
                      : 'text-[#D4D4D8] hover:text-white'
                  }`}
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                  Karaoke Sync
                </button>
                <button
                  type="button"
                  onClick={() => setMode('fullscreen')}
                  className={`px-3.5 sm:px-4 py-2 rounded-full text-xs transition-all cursor-pointer ${
                    mode === 'fullscreen'
                      ? 'bg-[#FF5500] text-[#08080A] font-bold shadow-[0_0_15px_rgba(255,85,0,0.4)]'
                      : 'text-[#D4D4D8] hover:text-white'
                  }`}
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                  Full-Screen View
                </button>
              </div>
            </div>

            {/* Viewport Stage */}
            {mode === 'fullscreen' ? (
              <div className="max-w-5xl mx-auto flex flex-col lg:flex-row items-center lg:items-stretch gap-4">
                <div className="w-full lg:flex-1 max-w-3xl bg-[#08080A] border border-white/10 rounded-lg overflow-hidden shadow-2xl">
                  <img
                    src={FULLSCREEN_STYLES[fullscreenStyle].image}
                    alt={FULLSCREEN_STYLES[fullscreenStyle].alt}
                    className="w-full h-auto block"
                  />
                </div>

                {/* Right-Hand Mode Selector Rail */}
                <div className="w-full lg:w-60 shrink-0 flex flex-col justify-center gap-3 lg:pl-2">
                  <div className="flex items-center gap-2 px-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FF5500]" />
                    <span
                      className="text-[11px] text-[#D4D4D8] uppercase tracking-[0.14em]"
                      style={{ fontFamily: "'JetBrains Mono', monospace" }}
                    >
                      Full-Screen Modes
                    </span>
                  </div>

                  <div className="grid grid-cols-2 lg:grid-cols-1 gap-1.5">
                    {(Object.keys(FULLSCREEN_STYLES) as FullscreenStyle[]).map((styleKey, idx) => {
                      const isActive = fullscreenStyle === styleKey;
                      return (
                        <button
                          key={styleKey}
                          type="button"
                          onClick={() => setFullscreenStyle(styleKey)}
                          className={`group relative flex items-center justify-between px-3.5 py-3 rounded-xl text-left transition-all duration-200 cursor-pointer ${
                            isActive
                              ? 'bg-gradient-to-r from-[#FF5500]/20 via-[#FF5500]/8 to-transparent text-white shadow-[inset_2px_0_0_#FF5500]'
                              : 'text-[#A1A1AA] hover:text-white hover:bg-white/[0.04]'
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <span
                              className={`text-[11px] font-medium ${
                                isActive ? 'text-[#FF5500]' : 'text-[#71717A] group-hover:text-[#A1A1AA]'
                              }`}
                              style={{ fontFamily: "'JetBrains Mono', monospace" }}
                            >
                              0{idx + 1}
                            </span>
                            <span
                              className={`text-sm truncate ${
                                isActive ? 'font-semibold text-white' : 'font-medium'
                              }`}
                              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                            >
                              {FULLSCREEN_STYLES[styleKey].label}
                            </span>
                          </div>
                          <span
                            className={`w-1.5 h-1.5 rounded-full transition-all ${
                              isActive
                                ? 'bg-[#FF5500] shadow-[0_0_8px_rgba(255,85,0,0.9)] scale-100'
                                : 'bg-transparent scale-0 group-hover:bg-white/25 group-hover:scale-100'
                            }`}
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            ) : (
              <div className="relative w-full max-w-3xl mx-auto bg-[#08080A] border border-white/10 rounded-lg overflow-hidden shadow-2xl">
                <img
                  src={
                    mode === 'studio'
                      ? '/assets/lyrix/youtube-music.jpg'
                      : karaokeTheme === 'dark'
                      ? '/assets/lyrix/karaoke-dark.jpg'
                      : '/assets/lyrix/karaoke-light.jpg'
                  }
                  alt={
                    mode === 'studio'
                      ? 'LYRIX Studio Player with YouTube Music integration'
                      : `LYRIX Karaoke Sync (${karaokeTheme === 'dark' ? 'Dark Mode' : 'Light Mode'})`
                  }
                  className="w-full h-auto block"
                />

                {mode === 'karaoke' ? (
                  <div className="absolute top-3 right-3 flex items-center gap-1 p-1 rounded-full bg-[#141417]/90 backdrop-blur-md border border-white/15 shadow-lg">
                    <button
                      type="button"
                      onClick={() => setKaraokeTheme('dark')}
                      className={`px-3 py-1 rounded-full text-xs flex items-center gap-1.5 transition-all cursor-pointer ${
                        karaokeTheme === 'dark'
                          ? 'bg-[#FF5500] text-[#08080A] font-bold'
                          : 'text-[#D4D4D8] hover:text-white'
                      }`}
                      style={{ fontFamily: "'JetBrains Mono', monospace" }}
                    >
                      <Moon className="w-3.5 h-3.5" />
                      <span>Dark</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setKaraokeTheme('light')}
                      className={`px-3 py-1 rounded-full text-xs flex items-center gap-1.5 transition-all cursor-pointer ${
                        karaokeTheme === 'light'
                          ? 'bg-white text-[#08080A] font-bold'
                          : 'text-[#D4D4D8] hover:text-white'
                      }`}
                      style={{ fontFamily: "'JetBrains Mono', monospace" }}
                    >
                      <Sun className="w-3.5 h-3.5" />
                      <span>Light</span>
                    </button>
                  </div>
                ) : (
                  <span
                    className="absolute top-3 right-3 px-3 py-1 rounded bg-[#141417]/90 border border-white/15 text-white text-xs"
                    style={{ fontFamily: "'JetBrains Mono', monospace" }}
                  >
                    YOUTUBE MUSIC &amp; STUDIO
                  </span>
                )}
              </div>
            )}

            {/* Mode Descriptive Feature Callout */}
            <div className="p-5 sm:p-6 bg-[#0b0b0d] border border-white/10 rounded-lg flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#FF5500] shadow-[0_0_6px_rgba(255,85,0,0.8)] shrink-0" />
                  <h3
                    className="text-base sm:text-lg font-medium text-white"
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    {activeCallout.title}
                  </h3>
                </div>
                <p className="text-sm sm:text-base text-[#D4D4D8] max-w-4xl">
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
                      : 'bg-[#202024] hover:bg-[#28282e] border-white/10 text-white'
                  }`}
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                  <SlidersHorizontal className="w-4 h-4 text-[#FF5500]" />
                  <span>{offsetCalibrated ? 'OFFSET: +0.00ms' : 'CALIBRATE OFFSET'}</span>
                </button>
              </div>
            </div>
          </section>

          {/* Screenshots & Demo Video Placeholder Section */}
          <section className="mb-12 space-y-5">
            <div>
              <span
                className="text-xs text-[#FF5500] uppercase tracking-wider font-semibold"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                // MEDIA &amp; DEMO
              </span>
              <h2
                className="text-2xl sm:text-4xl font-semibold text-white uppercase tracking-[-0.02em] mt-1"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                Screenshots &amp; Demo Showcase
              </h2>
              <p className="text-sm sm:text-base text-[#D4D4D8] mt-1">
                Real captures from LYRIX on Windows, plus a dedicated slot for a walkthrough demo video.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-[#141417] border border-white/10 rounded-xl overflow-hidden flex flex-col">
                <div className="aspect-video bg-[#08080A]">
                  <img
                    src="/assets/lyrix/youtube-music.jpg"
                    alt="LYRIX Home & YouTube Music Studio"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-3.5 text-sm font-medium text-white">YouTube Music &amp; Home</div>
              </div>

              <div className="bg-[#141417] border border-white/10 rounded-xl overflow-hidden flex flex-col">
                <div className="aspect-video bg-[#08080A]">
                  <img
                    src="/assets/lyrix/karaoke-sync.jpg"
                    alt="LYRIX Karaoke Word Sync"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-3.5 text-sm font-medium text-white">Karaoke Word Sync</div>
              </div>

              <div className="bg-[#141417] border border-white/10 rounded-xl overflow-hidden flex flex-col">
                <div className="aspect-video bg-[#08080A]">
                  <img
                    src="/assets/lyrix/fullscreen-view.jpg"
                    alt="LYRIX Full-Screen Kinetic View"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-3.5 text-sm font-medium text-white">Full-Screen Kinetic View</div>
              </div>

              {/* Demo Video / Custom Image Placeholder */}
              <div className="bg-[#141417] border border-dashed border-[#FF5500]/45 rounded-xl overflow-hidden flex flex-col justify-between">
                <div className="aspect-video bg-[#08080A] flex flex-col items-center justify-center p-4 text-center gap-2">
                  <div className="w-11 h-11 rounded-full bg-[#FF5500]/15 border border-[#FF5500]/40 flex items-center justify-center text-[#FF5500]">
                    <Play className="w-5 h-5 ml-0.5" />
                  </div>
                  <span
                    className="text-xs text-[#F4F4F5] font-medium"
                    style={{ fontFamily: "'JetBrains Mono', monospace" }}
                  >
                    DEMO VIDEO / OVERLAY CAPTURE
                  </span>
                </div>
                <div className="p-3.5 text-sm text-[#D4D4D8]">
                  Placeholder for demo clip or floating overlay screenshot
                </div>
              </div>
            </div>
          </section>

          {/* Key Features & Capabilities Bento Grid */}
          <section className="space-y-6 mb-12">
            <div className="space-y-1">
              <span
                className="text-xs text-[#FF5500] uppercase tracking-wider font-semibold"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                // CAPABILITY MATRIX
              </span>
              <h2
                className="text-3xl sm:text-5xl font-semibold text-white uppercase tracking-[-0.03em]"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                Key Features &amp; Capabilities
              </h2>
              <p className="text-sm sm:text-base text-[#D4D4D8]">
                Designed for listeners who want both effortless playback and expressive lyrics.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {CAPABILITY_CARDS.map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.module}
                    className="group bg-[#141417] border border-white/10 hover:border-[#FF5500]/45 hover:bg-[#19191d] transition-all duration-300 p-6 rounded-xl flex flex-col justify-between space-y-4 shadow-md"
                  >
                    <div className="space-y-4">
                      <div className="w-12 h-12 rounded-lg bg-[#FF5500]/15 border border-[#FF5500]/25 flex items-center justify-center text-[#FF5500] group-hover:bg-[#FF5500] group-hover:text-[#08080A] transition-colors shadow-sm">
                        <Icon className="w-6 h-6" />
                      </div>
                      <div className="space-y-2">
                        <h3
                          className="text-lg font-semibold text-white group-hover:text-[#FF5500] transition-colors"
                          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                        >
                          {card.title}
                        </h3>
                        <p className="text-sm sm:text-base text-[#D4D4D8] leading-relaxed">
                          {card.description}
                        </p>
                      </div>
                    </div>
                    <div
                      className="pt-2 flex items-center justify-between text-sm text-[#E4E4E7]"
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

          {/* Word-Level Synced Lyrics Sub-Section */}
          <section className="p-6 bg-[#141417] border border-white/10 rounded-xl mb-12 flex flex-col md:flex-row items-center justify-between gap-6 shadow-lg">
            <div className="space-y-2 max-w-xl">
              <div
                className="flex items-center gap-2 text-xs text-[#FF5500]"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                <AudioLines className="w-4 h-4" />
                <span>TIMELINE SYNCHRONIZATION</span>
              </div>
              <h4
                className="text-2xl font-semibold text-white tracking-[-0.01em]"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                Word-Level Synced Lyrics
              </h4>
              <p className="text-sm sm:text-base text-[#D4D4D8] leading-relaxed">
                LYRIX maps word-level timestamps from lyrics providers to the playback timeline for smooth karaoke-style highlighting.
              </p>
            </div>

            <div className="w-full md:w-80 h-24 bg-[#08080A] border border-white/10 rounded-lg p-2.5 flex items-end justify-between gap-1">
              {SPECTROGRAM_BARS.map((barClass, i) => (
                <div
                  key={i}
                  className={`w-1.5 bg-gradient-to-t from-[#FF3300] to-[#FF9F1C] rounded-full ${barClass}`}
                />
              ))}
            </div>
          </section>

          {/* LYRICS ENGINE SECTION */}
          <section
            id="lyrix-engine"
            className="bg-[#141417] border border-white/10 rounded-xl p-6 sm:p-8 mb-12 space-y-6 scroll-mt-28 md:scroll-mt-20"
          >
            <div>
              <span
                className="text-xs text-[#FF5500] uppercase tracking-wider font-semibold"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                // LYRICS ENGINE
              </span>
              <h2
                className="text-2xl sm:text-4xl font-semibold text-white uppercase tracking-[-0.02em] mt-1"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                Dual-Provider Lyrics Pipeline
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-[#0b0b0d] border border-white/10 rounded-xl p-5 space-y-2">
                <div
                  className="text-xs text-[#FF5500] font-semibold"
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                  PROVIDERS
                </div>
                <h3 className="text-lg font-semibold text-white">LiriQo &amp; LRCLIB</h3>
                <p className="text-sm text-[#D4D4D8] leading-relaxed">
                  Uses <strong className="text-white">LiriQo</strong> as the primary provider for rich word-level timing, with <strong className="text-white">LRCLIB</strong> as an automatic fallback so tracks always resolve.
                </p>
              </div>

              <div className="bg-[#0b0b0d] border border-white/10 rounded-xl p-5 space-y-2">
                <div
                  className="text-xs text-[#FF5500] font-semibold"
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                  FORMATS
                </div>
                <h3 className="text-lg font-semibold text-white">Word, Syllable, .lrc &amp; Plain</h3>
                <p className="text-sm text-[#D4D4D8] leading-relaxed">
                  Supports word-level and syllable-level karaoke lyrics, standard <code className="text-[#FF9F1C]">.lrc</code> files, and scrollable plain-text lyrics.
                </p>
              </div>

              <div className="bg-[#0b0b0d] border border-white/10 rounded-xl p-5 space-y-2">
                <div
                  className="text-xs text-[#FF5500] font-semibold"
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                  CACHING
                </div>
                <h3 className="text-lg font-semibold text-white">Instant Local Reload</h3>
                <p className="text-sm text-[#D4D4D8] leading-relaxed">
                  Fetched lyrics are cached locally on disk so replaying any track loads synchronized lyrics instantaneously.
                </p>
              </div>
            </div>
          </section>

          {/* AUDIO ARCHITECTURE SECTION */}
          <section
            id="lyrix-architecture"
            className="bg-[#141417] border border-white/10 rounded-xl p-6 sm:p-8 mb-12 space-y-6 scroll-mt-28 md:scroll-mt-20"
          >
            <div>
              <span
                className="text-xs text-[#FF5500] uppercase tracking-wider font-semibold"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                // AUDIO ARCHITECTURE
              </span>
              <h2
                className="text-2xl sm:text-4xl font-semibold text-white uppercase tracking-[-0.02em] mt-1"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                Playback &amp; Sync Flow
              </h2>
              <p className="text-sm sm:text-base text-[#D4D4D8] mt-1">
                The Chrome extension connects through a secure local WebSocket (<code className="text-[#FF9F1C]">127.0.0.1:8765</code>) directly into the Electron main process.
              </p>
            </div>

            {/* Architecture Flow Diagram */}
            <div className="grid grid-cols-1 lg:grid-cols-11 gap-4 items-center">
              {/* Sources */}
              <div className="lg:col-span-4 space-y-3">
                <div className="bg-[#0b0b0d] border border-[#FF5500]/40 rounded-xl p-4">
                  <span
                    className="text-xs text-[#FF5500] font-semibold"
                    style={{ fontFamily: "'JetBrains Mono', monospace" }}
                  >
                    PRIORITY 1
                  </span>
                  <div className="text-base font-semibold text-white mt-0.5">
                    Built-in YouTube Player
                  </div>
                  <p className="text-sm text-[#D4D4D8] mt-1">
                    Primary desktop playback source with queue &amp; playlist control.
                  </p>
                </div>

                <div className="bg-[#0b0b0d] border border-white/15 rounded-xl p-4">
                  <span
                    className="text-xs text-[#D4D4D8] font-semibold"
                    style={{ fontFamily: "'JetBrains Mono', monospace" }}
                  >
                    PRIORITY 2 • WS 127.0.0.1:8765
                  </span>
                  <div className="text-base font-semibold text-white mt-0.5">
                    Chrome Extension (YouTube Music)
                  </div>
                  <p className="text-sm text-[#D4D4D8] mt-1">
                    Streams live track &amp; timestamp data via secure local WebSocket.
                  </p>
                </div>
              </div>

              {/* Arrow */}
              <div className="lg:col-span-1 flex justify-center">
                <div className="w-9 h-9 rounded-full bg-[#FF5500]/15 border border-[#FF5500]/40 flex items-center justify-center text-[#FF5500] rotate-90 lg:rotate-0">
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>

              {/* PlaybackManager */}
              <div className="lg:col-span-2 bg-[#1c1c20] border border-[#FF5500]/50 rounded-xl p-5 text-center space-y-1.5 shadow-[0_0_24px_rgba(255,85,0,0.12)]">
                <Cpu className="w-6 h-6 text-[#FF5500] mx-auto" />
                <div className="text-base font-bold text-white">PlaybackManager</div>
                <div
                  className="text-xs text-[#D4D4D8]"
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                  Electron Main Process
                </div>
              </div>

              {/* Arrow */}
              <div className="lg:col-span-1 flex justify-center">
                <div className="w-9 h-9 rounded-full bg-[#FF5500]/15 border border-[#FF5500]/40 flex items-center justify-center text-[#FF5500] rotate-90 lg:rotate-0">
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>

              {/* Consumers */}
              <div className="lg:col-span-3 grid grid-cols-2 lg:grid-cols-1 gap-2.5">
                {['Now Playing Bar', 'Lyrics Manager', 'Full-Screen Player', 'Floating Overlay'].map(
                  (target) => (
                    <div
                      key={target}
                      className="bg-[#0b0b0d] border border-white/10 rounded-lg px-4 py-2.5 text-sm font-medium text-white flex items-center justify-between"
                    >
                      <span>{target}</span>
                      <span className="w-2 h-2 rounded-full bg-[#FF5500]" />
                    </div>
                  ),
                )}
              </div>
            </div>
          </section>

          {/* DESIGN SYSTEM SECTION */}
          <section
            id="lyrix-design-system"
            className="bg-[#141417] border border-white/10 rounded-xl p-6 sm:p-8 mb-12 space-y-6 scroll-mt-28 md:scroll-mt-20"
          >
            <div>
              <span
                className="text-xs text-[#FF5500] uppercase tracking-wider font-semibold"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                // DESIGN SYSTEM
              </span>
              <h2
                className="text-2xl sm:text-4xl font-semibold text-white uppercase tracking-[-0.02em] mt-1"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                Colors, Typography &amp; Themes
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              {/* Color Palette */}
              <div className="bg-[#0b0b0d] border border-white/10 rounded-xl p-5 space-y-3">
                <div
                  className="text-xs text-[#FF5500] font-semibold"
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                  COLOR PALETTE
                </div>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  {[
                    { name: 'Obsidian', hex: '#0b0b0d', bg: 'bg-[#0b0b0d] border border-white/20' },
                    { name: 'Carbon', hex: '#141417', bg: 'bg-[#141417] border border-white/20' },
                    { name: 'Electric Ember', hex: '#FF5500', bg: 'bg-[#FF5500]' },
                    { name: 'Pure Text', hex: '#FFFFFF', bg: 'bg-white' },
                  ].map((swatch) => (
                    <div key={swatch.name} className="flex items-center gap-2.5">
                      <span className={`w-8 h-8 rounded-lg shrink-0 ${swatch.bg}`} />
                      <div>
                        <div className="text-white font-medium text-xs">{swatch.name}</div>
                        <div
                          className="text-xs text-[#D4D4D8]"
                          style={{ fontFamily: "'JetBrains Mono', monospace" }}
                        >
                          {swatch.hex}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Typography */}
              <div className="bg-[#0b0b0d] border border-white/10 rounded-xl p-5 space-y-3">
                <div
                  className="text-xs text-[#FF5500] font-semibold"
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                  TYPOGRAPHY
                </div>
                <div className="space-y-2.5 text-sm">
                  <div>
                    <div
                      className="text-lg font-bold text-white"
                      style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                    >
                      Space Grotesk
                    </div>
                    <div className="text-xs text-[#D4D4D8]">Display headings &amp; lyric titles</div>
                  </div>
                  <div>
                    <div className="text-base font-medium text-white">Geist</div>
                    <div className="text-xs text-[#D4D4D8]">UI copy &amp; descriptions</div>
                  </div>
                  <div>
                    <div
                      className="text-sm font-medium text-[#FF9F1C]"
                      style={{ fontFamily: "'JetBrains Mono', monospace" }}
                    >
                      JetBrains Mono
                    </div>
                    <div className="text-xs text-[#D4D4D8]">Timestamps, tags &amp; system labels</div>
                  </div>
                </div>
              </div>

              {/* Dark & Light Theme Support */}
              <div className="bg-[#0b0b0d] border border-white/10 rounded-xl p-5 space-y-3">
                <div
                  className="text-xs text-[#FF5500] font-semibold"
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                  DARK / LIGHT THEME
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-[#141417] border border-white/15 rounded-lg p-3 space-y-1.5">
                    <div className="text-xs font-semibold text-white">Dark Mode</div>
                    <div className="h-2 w-3/4 bg-[#FF5500] rounded-full" />
                    <div className="h-2 w-1/2 bg-white/30 rounded-full" />
                  </div>
                  <div className="bg-[#f8fafc] border border-gray-300 rounded-lg p-3 space-y-1.5">
                    <div className="text-xs font-semibold text-gray-900">Light Mode</div>
                    <div className="h-2 w-3/4 bg-[#FF5500] rounded-full" />
                    <div className="h-2 w-1/2 bg-gray-400 rounded-full" />
                  </div>
                </div>
                <p className="text-xs text-[#D4D4D8]">
                  Supports both dark and light themes with personalized display settings.
                </p>
              </div>
            </div>
          </section>

          {/* TECH STACK & CHALLENGES */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-12">
            {/* Tech Stack */}
            <div className="lg:col-span-4 bg-[#141417] border border-white/10 rounded-xl p-6 space-y-4">
              <div className="flex items-center gap-2">
                <Layers className="w-4 h-4 text-[#FF5500]" />
                <span
                  className="text-xs text-[#FF5500] uppercase tracking-wider font-semibold"
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                  // TECH STACK
                </span>
              </div>
              <h2
                className="text-2xl font-semibold text-white uppercase"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                Built With
              </h2>
              <div className="flex flex-wrap gap-2">
                {TECH_STACK.map((tech) => (
                  <span
                    key={tech}
                    className="px-3.5 py-2 bg-[#0b0b0d] border border-white/10 rounded-lg text-sm text-white font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Challenges & Solutions */}
            <div className="lg:col-span-8 bg-[#141417] border border-white/10 rounded-xl p-6 space-y-4">
              <div className="flex items-center gap-2">
                <Wrench className="w-4 h-4 text-[#FF5500]" />
                <span
                  className="text-xs text-[#FF5500] uppercase tracking-wider font-semibold"
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                  // ENGINEERING NOTES
                </span>
              </div>
              <h2
                className="text-2xl font-semibold text-white uppercase"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                Challenges &amp; Solutions
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {CHALLENGES.map((item) => (
                  <div
                    key={item.label}
                    className="bg-[#0b0b0d] border border-white/10 rounded-xl p-4 space-y-2"
                  >
                    <span
                      className="text-xs text-[#FF5500] font-semibold"
                      style={{ fontFamily: "'JetBrains Mono', monospace" }}
                    >
                      {item.label}
                    </span>
                    <p className="text-sm text-[#F4F4F5] font-medium leading-snug">
                      {item.problem}
                    </p>
                    <p className="text-sm text-[#D4D4D8] leading-snug">{item.solution}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* RELEASES SECTION */}
          <section
            id="lyrix-releases"
            className="bg-[#141417] border border-white/10 rounded-xl p-6 sm:p-8 mb-12 space-y-5 scroll-mt-28 md:scroll-mt-20"
          >
            <div>
              <span
                className="text-xs text-[#FF5500] uppercase tracking-wider font-semibold"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                // RELEASES &amp; CHANGELOG
              </span>
              <h2
                className="text-2xl sm:text-4xl font-semibold text-white uppercase tracking-[-0.02em] mt-1"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                Latest Updates
              </h2>
            </div>

            <div className="space-y-3">
              {RELEASE_ITEMS.map((rel) => (
                <div
                  key={rel.title}
                  className="bg-[#0b0b0d] border border-white/10 rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2.5">
                      <span
                        className="px-2.5 py-0.5 rounded bg-[#FF5500]/15 border border-[#FF5500]/35 text-[#FF5500] text-xs font-semibold"
                        style={{ fontFamily: "'JetBrains Mono', monospace" }}
                      >
                        {rel.tag}
                      </span>
                      <h3 className="text-base sm:text-lg font-semibold text-white">{rel.title}</h3>
                    </div>
                    <p className="text-sm text-[#D4D4D8]">{rel.details}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Bottom CTA Banner */}
          <section className="w-full bg-[#141417] border border-white/10 rounded-xl p-6 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 shadow-xl">
            <div className="space-y-1.5">
              <h3
                className="text-2xl sm:text-[2rem] text-white uppercase font-bold tracking-tight"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                Try LYRIX on Windows
              </h3>
              <p className="text-sm sm:text-base text-[#D4D4D8] max-w-xl">
                Download the latest Windows release, explore the source code on GitHub, or head back to my portfolio.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={DOWNLOAD_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-[#FF5500] hover:bg-[#FF6B00] text-[#08080A] font-bold rounded-full shadow-[0_0_24px_rgba(255,85,0,0.4)] transition-all duration-200 inline-flex items-center gap-2 text-sm sm:text-base"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                <ArrowDownToLine className="w-4 h-4" />
                <span>Download for Windows</span>
              </a>

              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-[#0b0b0d] hover:bg-[#222226] text-white border border-white/15 hover:border-[#FF5500]/50 font-semibold rounded-full transition-all duration-200 inline-flex items-center gap-2 text-sm sm:text-base"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                <span>View on GitHub</span>
                <ExternalLink className="w-4 h-4 text-[#FF5500]" />
              </a>

              <button
                type="button"
                onClick={onBack}
                className="px-6 py-3 bg-[#222226] hover:bg-[#2e2e32] text-white border border-white/10 font-semibold rounded-full transition-all duration-200 inline-flex items-center gap-2 text-sm sm:text-base cursor-pointer"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Portfolio</span>
              </button>
            </div>
          </section>
        </div>
      </main>

      {/* Obsidian Footer */}
      <footer className="w-full bg-[#08080A] border-t border-white/10 pt-10 pb-8 shadow-[0_-1px_8px_rgba(0,0,0,0.5)] mt-8">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8">
            <div className="md:col-span-6 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 bg-[#FF5500] shadow-[0_0_6px_rgba(255,85,0,0.8)]" />
                  <span
                    className="text-lg uppercase tracking-tight text-white font-semibold"
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    LYRIX — MUSIC PLAYER &amp; LYRICS STUDIO
                  </span>
                </div>
                <p className="text-sm text-[#D4D4D8] max-w-md">
                  A Windows desktop music player and real-time lyrics studio with YouTube playback, YouTube Music extension sync, floating overlays, and full-screen lyric modes.
                </p>
              </div>
            </div>

            <div className="md:col-span-6 space-y-3">
              <span
                className="text-xs font-semibold text-white tracking-[0.12em] uppercase block"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                PROJECT METADATA
              </span>
              <div
                className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                <div className="bg-[#141417] border border-white/10 p-3 rounded">
                  <div className="text-xs text-[#D4D4D8]">PLATFORM</div>
                  <div className="text-white font-semibold mt-1 text-xs">WINDOWS DESKTOP</div>
                </div>
                <div className="bg-[#141417] border border-white/10 p-3 rounded">
                  <div className="text-xs text-[#D4D4D8]">PROVIDERS</div>
                  <div className="text-white font-semibold mt-1 text-xs">LIRIQO / LRCLIB</div>
                </div>
                <div className="bg-[#141417] border border-white/10 p-3 rounded">
                  <div className="text-xs text-[#D4D4D8]">ROLE</div>
                  <div className="text-white font-semibold mt-1 text-xs">SOLO DEV</div>
                </div>
                <div className="bg-[#141417] border border-white/10 p-3 rounded">
                  <div className="text-xs text-[#D4D4D8]">SOURCE</div>
                  <div className="text-white font-semibold mt-1 text-xs">YT / YT MUSIC</div>
                </div>
              </div>
            </div>
          </div>

          <div
            className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-[#D4D4D8] border-t border-white/10"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
          >
            <span>© 2026 LYRIX STUDIO • BUILT BY RANUSHYT</span>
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
