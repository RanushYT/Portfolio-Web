import { useState } from 'react';

interface LyrixProjectPageProps {
  onBack: () => void;
}

type GalleryTab = 'ytmusic' | 'karaoke' | 'fullscreen';

const GALLERY_ITEMS: Record<
  GalleryTab,
  {
    label: string;
    badge: string;
    image: string;
    title: string;
    caption: string;
  }
> = {
  ytmusic: {
    label: 'YouTube Music & Studio',
    badge: 'Studio Player',
    image: '/assets/lyrix/youtube-music.jpg',
    title: 'Built-in YouTube Playback & YouTube Music Integration',
    caption:
      'Stream tracks directly through built-in YouTube playback or connect with YouTube Music via the live extension. LYRIX automatically detects what is playing and keeps your recent sessions, playlists, and synchronized lyrics in one place.',
  },
  karaoke: {
    label: 'Karaoke Sync',
    badge: 'Word-by-Word Sync',
    image: '/assets/lyrix/karaoke-sync.jpg',
    title: 'Real-Time Karaoke-Style Word Highlighting',
    caption:
      'Follow every beat with precision word-level lyric highlighting over an adaptive blurred album-art backdrop, so you never lose your place during fast verses or choruses.',
  },
  fullscreen: {
    label: 'Full-Screen View',
    badge: 'Live Lyric Impact',
    image: '/assets/lyrix/fullscreen-view.jpg',
    title: 'Multiple Immersive Full-Screen Lyric Modes',
    caption:
      'Switch between clean synchronized lyric lists and bold Live Lyric Impact typography views with upcoming stanza previews and instant seek-on-click controls.',
  },
};

const CORE_FEATURES = [
  {
    icon: '▶️',
    title: 'YouTube & YouTube Music Sync',
    description:
      'Listen to your favourite tracks through built-in YouTube playback or seamless YouTube Music integration with automatic song detection.',
  },
  {
    icon: '🎤',
    title: 'Karaoke-Style Word Highlighting',
    description:
      'Real-time word-by-word highlighting synced to the track timeline for an expressive, sing-along desktop experience.',
  },
  {
    icon: '🪟',
    title: 'Floating Lyrics Overlays',
    description:
      'Keep a sleek, customizable floating lyrics bar on top of your workspace while coding, studying, or browsing.',
  },
  {
    icon: '✨',
    title: 'Multiple Full-Screen Modes',
    description:
      'Transform your display into a visual lyrics stage with ambient album-art backdrops and high-impact typography modes.',
  },
  {
    icon: '🔍',
    title: 'Automatic Song Detection',
    description:
      'No manual searching needed — LYRIX automatically identifies the active track and loads synchronized lyrics in real time.',
  },
  {
    icon: '🎨',
    title: 'Personalized Display Settings',
    description:
      'Tailor typography, highlight colors, layout density, and overlay behavior to match your personal listening vibe.',
  },
];

export default function LyrixProjectPage({ onBack }: LyrixProjectPageProps) {
  const [activeTab, setActiveTab] = useState<GalleryTab>('ytmusic');
  const activeItem = GALLERY_ITEMS[activeTab];

  return (
    <div className="min-h-screen relative z-10 pb-16">
      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-40 backdrop-blur-md bg-white/80 border-b border-gray-200/70">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-sm font-semibold text-gray-800 hover:text-violet-700 transition-colors cursor-pointer group"
          >
            <span className="w-8 h-8 rounded-full bg-gray-100 group-hover:bg-violet-100 flex items-center justify-center transition-colors">
              ←
            </span>
            <span>Back to Portfolio</span>
          </button>

          <div className="flex items-center gap-2">
            <span className="hidden sm:inline-flex px-3 py-1 rounded-full bg-violet-100/80 text-violet-900 text-xs font-semibold border border-violet-200/70">
              Desktop Music &amp; Lyrics Studio
            </span>
            <span className="text-xs font-mono text-gray-500">LYRIX</span>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-8 pt-10 space-y-12">
        {/* Hero Header */}
        <section className="bg-white rounded-3xl border border-gray-200/90 shadow-xs p-6 sm:p-10 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-100/80 text-violet-900 text-xs font-semibold border border-violet-200/70">
              <svg className="w-3.5 h-3.5 text-violet-700" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2z" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Featured Product Showcase
            </span>
            <span className="font-handwriting text-lg text-violet-700 -rotate-2 select-none">
              Feel Every Lyric Live ~
            </span>
          </div>

          <div className="space-y-4 max-w-4xl">
            <h1 className="text-3xl sm:text-5xl font-extrabold text-gray-950 tracking-tight leading-tight">
              LYRIX — Music Player &amp; Lyrics Studio
            </h1>
            <p className="text-gray-600 text-base sm:text-lg leading-relaxed">
              A modern desktop music experience that brings music playback and real-time synchronized lyrics together. Listen to your favourite tracks through built-in YouTube playback or YouTube Music integration, while LYRIX automatically detects songs and displays synchronized lyrics in a beautiful, immersive interface.
            </p>
            <p className="text-gray-600 text-base sm:text-lg leading-relaxed">
              Customize your listening experience with floating lyrics overlays, multiple full-screen lyric modes, karaoke-style word highlighting, and personalized display settings.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 pt-2">
            {[
              'Built-in YouTube Playback',
              'YouTube Music Integration',
              'Automatic Song Detection',
              'Floating Lyrics Overlay',
              'Full-Screen Lyric Modes',
              'Karaoke Word Highlighting',
              'Personalized Display Settings',
            ].map((tag) => (
              <span
                key={tag}
                className="px-3.5 py-1.5 bg-violet-100/70 text-violet-900 text-xs font-semibold rounded-full border border-violet-200/60"
              >
                {tag}
              </span>
            ))}
          </div>
        </section>

        {/* Interactive Product Gallery */}
        <section className="bg-white rounded-3xl border border-gray-200/90 shadow-xs p-6 sm:p-10 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-950">
                Interface &amp; Lyric Modes
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                Switch between views to explore how LYRIX adapts to how you listen.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {(Object.keys(GALLERY_ITEMS) as GalleryTab[]).map((tabKey) => {
                const item = GALLERY_ITEMS[tabKey];
                const isActive = activeTab === tabKey;
                return (
                  <button
                    key={tabKey}
                    type="button"
                    onClick={() => setActiveTab(tabKey)}
                    className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-all cursor-pointer ${
                      isActive
                        ? 'bg-zinc-950 text-white border-zinc-950 shadow-sm'
                        : 'bg-gray-50 text-gray-700 border-gray-200 hover:border-violet-400 hover:bg-violet-50/50'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Large Screenshot Display */}
          <div className="rounded-2xl overflow-hidden border border-gray-200 bg-slate-950 shadow-lg relative">
            <img
              src={activeItem.image}
              alt={activeItem.title}
              className="w-full h-auto max-h-[560px] object-contain mx-auto"
            />
            <span className="absolute top-4 right-4 px-3 py-1 rounded-full bg-black/70 backdrop-blur-xs text-white text-xs font-semibold border border-white/15">
              {activeItem.badge}
            </span>
          </div>

          <div className="bg-violet-50/60 border border-violet-100 rounded-2xl p-5">
            <h3 className="text-lg font-bold text-gray-950">{activeItem.title}</h3>
            <p className="text-sm sm:text-base text-gray-600 mt-1 leading-relaxed">
              {activeItem.caption}
            </p>
          </div>
        </section>

        {/* Core Features Grid */}
        <section className="space-y-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-950">
              Key Features &amp; Capabilities
            </h2>
            <p className="text-sm sm:text-base text-gray-600 mt-1">
              Designed for listeners who want both effortless playback and expressive lyrics.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {CORE_FEATURES.map((feature) => (
              <div
                key={feature.title}
                className="bg-white rounded-2xl border border-gray-200/90 p-6 shadow-xs hover:shadow-md transition-shadow space-y-2.5"
              >
                <div className="w-10 h-10 rounded-xl bg-violet-100/80 flex items-center justify-center text-xl">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-bold text-gray-950">{feature.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Bottom Back CTA */}
        <section className="bg-white rounded-3xl border border-gray-200/90 p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="text-xl font-bold text-gray-950">Want to see more projects?</h3>
            <p className="text-sm text-gray-600 mt-0.5">
              Head back to explore my engineering prototypes, AI experiments, and content work.
            </p>
          </div>
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center justify-center gap-2 bg-zinc-950 hover:bg-zinc-800 text-white font-semibold px-6 py-3 rounded-full transition-all shadow-md hover:shadow-lg cursor-pointer shrink-0"
          >
            <span>← Back to Portfolio</span>
          </button>
        </section>
      </main>
    </div>
  );
}
