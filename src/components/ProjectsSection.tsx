import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import type { ProjectItem } from '../types';
import {
  FILTER_TABS,
  type FilterCategory,
  type ShowcaseProject,
} from '../data/projects';
import SocialProofModal from './SocialProofModal';

interface ProjectsSectionProps {
  projects: ShowcaseProject[];
  onOpenProjectModal: (project: ProjectItem) => void;
  onOpenLyrixPage: () => void;
}

function CardImageSlideshow({
  images,
  alt,
  isHovered,
}: {
  images: string[];
  alt: string;
  isHovered: boolean;
}) {
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    if (!isHovered || images.length <= 1) {
      setActiveIdx(0);
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % images.length);
    }, 1100);

    return () => window.clearInterval(timer);
  }, [isHovered, images.length]);

  return (
    <div className="relative w-full h-full overflow-hidden">
      <div
        className="flex w-full h-full transition-transform duration-500 ease-out"
        style={{ transform: `translateX(-${activeIdx * 100}%)` }}
      >
        {images.map((src, idx) => (
          <img
            key={src + idx}
            src={src}
            alt={`${alt} preview ${idx + 1}`}
            className="w-full h-full object-cover shrink-0"
          />
        ))}
      </div>

      {images.length > 1 && (
        <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 flex items-center gap-1 px-2 py-1 rounded-full bg-black/45 backdrop-blur-xs">
          {images.map((_, idx) => (
            <span
              key={idx}
              className={`h-1 rounded-full transition-all duration-300 ${
                activeIdx === idx ? 'w-3.5 bg-white' : 'w-1 bg-white/45'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default function ProjectsSection({
  projects,
  onOpenProjectModal,
  onOpenLyrixPage,
}: ProjectsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('All');
  const [startIndex, setStartIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState<number>(() => {
    if (typeof window === 'undefined') return 3;
    if (window.innerWidth < 768) return 1;
    if (window.innerWidth < 1024) return 2;
    return 3;
  });
  const [hoveredCardId, setHoveredCardId] = useState<string | null>(null);
  const [isSocialProofOpen, setIsSocialProofOpen] = useState(false);

  useEffect(() => {
    const updateVisibleCount = () => {
      if (window.innerWidth < 768) {
        setVisibleCount(1);
      } else if (window.innerWidth < 1024) {
        setVisibleCount(2);
      } else {
        setVisibleCount(3);
      }
    };
    window.addEventListener('resize', updateVisibleCount);
    return () => window.removeEventListener('resize', updateVisibleCount);
  }, []);

  const filteredCards =
    activeFilter === 'All'
      ? projects
      : projects.filter((card) => card.filterCategory === activeFilter);

  const maxStart = Math.max(0, filteredCards.length - visibleCount);
  const clampedStart = Math.min(startIndex, maxStart);

  const handleFilterChange = (tab: FilterCategory) => {
    setActiveFilter(tab);
    setStartIndex(0);
  };

  const handlePrev = () => {
    setStartIndex((prev) => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    setStartIndex((prev) => Math.min(maxStart, prev + 1));
  };

  const handleCardClick = (card: ShowcaseProject) => {
    if (card.actionType === 'lyrix') {
      onOpenLyrixPage();
    } else if (card.actionType === 'external' && card.externalUrl) {
      window.open(card.externalUrl, '_blank', 'noopener,noreferrer');
    } else if (card.actionType === 'modal') {
      onOpenProjectModal(
        card.modalProject || {
          id: card.id,
          category: 'university',
          title: card.title,
          subtitle: card.badge,
          description: card.description,
          tags: card.techStack,
          imageUrl: card.imageUrl,
          linkText: 'View Project',
          linkUrl: card.externalUrl,
        },
      );
    } else if (card.actionType === 'social-proof') {
      setIsSocialProofOpen(true);
    }
  };

  return (
    <section
      id="projects"
      className="pt-12 border-b border-gray-200/70 relative pb-16 scroll-mt-24"
    >
      {/* Centered Header */}
      <div className="text-center max-w-2xl mx-auto space-y-2.5 mb-8">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-950 tracking-tight">
          Featured Projects
        </h2>
        <p className="text-gray-500 text-sm sm:text-base">
          Selected works from my portfolio — from desktop apps and AI bots to robotics and viral media.
        </p>
      </div>

      {/* Filter Ticks / Pills */}
      <div className="flex flex-wrap items-center justify-center gap-2.5 mb-10">
        {FILTER_TABS.map((tab) => {
          const isActive = activeFilter === tab;
          return (
            <button
              key={tab}
              type="button"
              onClick={() => handleFilterChange(tab)}
              className={`px-5 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer ${
                isActive
                  ? 'bg-zinc-950 text-white shadow-sm'
                  : 'bg-white text-gray-700 border border-gray-200 hover:border-gray-400 hover:text-gray-950'
              }`}
            >
              {tab}
            </button>
          );
        })}
      </div>

      {/* Carousel + 3-Column Card Grid (non-overlapping arrows) */}
      <div className="flex items-center gap-3 md:gap-4">
        {/* Left Arrow */}
        {filteredCards.length > visibleCount && (
          <button
            type="button"
            onClick={handlePrev}
            disabled={clampedStart === 0}
            aria-label="Previous projects"
            className={`hidden md:flex shrink-0 w-10 h-10 rounded-full bg-white border border-gray-200 shadow-sm items-center justify-center transition-all cursor-pointer ${
              clampedStart === 0
                ? 'opacity-35 cursor-not-allowed'
                : 'hover:border-gray-400 hover:scale-105 text-gray-800'
            }`}
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        )}

        {/* Continuous Sliding Track (moves 1 card at a time without reloading) */}
        <div className="flex-1 min-w-0 overflow-hidden py-2">
          <motion.div
            animate={{ x: `-${clampedStart * (100 / visibleCount)}%` }}
            transition={{ type: 'spring', stiffness: 260, damping: 28 }}
            className="flex -mx-3"
          >
            {filteredCards.map((card) => (
              <div key={card.id} className="w-full md:w-1/2 lg:w-1/3 shrink-0 px-3 flex">
                <article
                  onClick={() => handleCardClick(card)}
                  onMouseEnter={() => setHoveredCardId(card.id)}
                  onMouseLeave={() => setHoveredCardId(null)}
                  className="w-full bg-white rounded-2xl border border-gray-200/90 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col justify-between group cursor-pointer"
                >
              {/* Top Media Preview */}
              <div className="relative aspect-[16/10] bg-gray-100 overflow-hidden border-b border-gray-100">
                {card.visualType === 'social' ? (
                  <div className="w-full h-full bg-gradient-to-br from-pink-600 via-rose-600 to-fuchsia-700 p-4 flex flex-col justify-between text-white">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="px-2 py-0.5 rounded-full bg-white/20 text-white font-semibold">
                        28-Day Case Study
                      </span>
                      <span className="font-mono text-pink-100">Reels Growth</span>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="bg-white/15 backdrop-blur-xs rounded-xl p-2.5">
                        <div className="text-lg font-extrabold leading-none">225K+</div>
                        <div className="text-[11px] text-pink-100 mt-1">Followers</div>
                      </div>
                      <div className="bg-white/15 backdrop-blur-xs rounded-xl p-2.5">
                        <div className="text-lg font-extrabold leading-none">61.6M+</div>
                        <div className="text-[11px] text-pink-100 mt-1">Organic Views</div>
                      </div>
                    </div>
                  </div>
                ) : card.images?.length || card.imageUrl ? (
                  <CardImageSlideshow
                    images={card.images && card.images.length > 0 ? card.images : [card.imageUrl!]}
                    alt={card.title}
                    isHovered={hoveredCardId === card.id}
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-950 p-5 flex flex-col justify-between text-white">
                    <span className="px-2.5 py-1 rounded-full bg-white/10 text-zinc-200 text-[10px] font-mono uppercase tracking-wider w-fit">
                      {card.badge}
                    </span>
                    <div className="text-base font-bold text-white line-clamp-2">
                      {card.title}
                    </div>
                  </div>
                )}

                {/* Top-right open icon */}
                <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 backdrop-blur-xs border border-gray-200/80 shadow-sm flex items-center justify-center text-gray-700 group-hover:bg-zinc-950 group-hover:text-white transition-colors">
                  <ExternalLink className="w-4 h-4" />
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-base sm:text-lg font-bold text-gray-950 leading-snug group-hover:text-indigo-700 transition-colors">
                      {card.title}
                    </h3>
                    <span className="px-2 py-0.5 rounded bg-gray-100 text-gray-600 text-[10px] font-bold tracking-wider uppercase shrink-0 border border-gray-200/80">
                      {card.badge}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed line-clamp-3">
                    {card.description}
                  </p>
                </div>

                {/* Tech Stack Footer */}
                <div className="pt-3 border-t border-gray-100 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-gray-500">
                  {card.techStack.map((tech) => (
                    <span key={tech} className="inline-flex items-center gap-1.5">
                      <span className="w-1 h-1 rounded-full bg-gray-400" />
                      <span>{tech}</span>
                    </span>
                  ))}
                </div>
              </div>
                </article>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right Arrow */}
        {filteredCards.length > visibleCount && (
          <button
            type="button"
            onClick={handleNext}
            disabled={clampedStart >= maxStart}
            aria-label="Next projects"
            className={`hidden md:flex shrink-0 w-10 h-10 rounded-full bg-white border border-gray-200 shadow-sm items-center justify-center transition-all cursor-pointer ${
              clampedStart >= maxStart
                ? 'opacity-35 cursor-not-allowed'
                : 'hover:border-gray-400 hover:scale-105 text-gray-800'
            }`}
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Mobile / Carousel Controls */}
      {filteredCards.length > visibleCount && (
        <div className="mt-6 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={handlePrev}
            disabled={clampedStart === 0}
            className="md:hidden px-3 py-1.5 rounded-full bg-white border border-gray-200 text-xs font-medium text-gray-700 disabled:opacity-40"
          >
            ← Prev
          </button>
          <div className="flex items-center gap-1.5">
            {Array.from({ length: maxStart + 1 }).map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setStartIndex(idx)}
                aria-label={`Show projects page ${idx + 1}`}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                  clampedStart === idx ? 'w-6 bg-zinc-950' : 'w-1.5 bg-gray-300'
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={handleNext}
            disabled={clampedStart >= maxStart}
            className="md:hidden px-3 py-1.5 rounded-full bg-white border border-gray-200 text-xs font-medium text-gray-700 disabled:opacity-40"
          >
            Next →
          </button>
        </div>
      )}

      {/* Social Media Proof & Case Study Modal */}
      <SocialProofModal
        isOpen={isSocialProofOpen}
        onClose={() => setIsSocialProofOpen(false)}
      />
    </section>
  );
}
