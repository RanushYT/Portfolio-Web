import { useEffect, useState } from 'react';
import { BarChart3, ExternalLink, Lightbulb, Mail, MessageSquare, X } from 'lucide-react';

interface SocialProofModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SocialProofModal({ isOpen, onClose }: SocialProofModalProps) {
  const [activeTab, setActiveTab] = useState<'views' | 'engagement' | 'messaging' | 'playbook'>('views');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="proof-modal-title"
      className="fixed inset-0 z-[10000] flex items-center justify-center p-3 sm:p-6 bg-black/50 backdrop-blur-xs animate-fade-in"
      onClick={onClose}
    >
      <div
        data-lenis-prevent
        className="bg-white text-gray-900 rounded-3xl max-w-4xl w-full max-h-[92vh] overflow-y-auto border border-gray-200 shadow-2xl p-5 sm:p-8 relative space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 flex items-center justify-center transition-colors cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header Section */}
        <div className="pr-10">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-blue-50 text-blue-700 border border-blue-200/80">
              VERIFIED META INSIGHTS
            </span>
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/80">
              Sep 5 – Oct 2 (28 Days)
            </span>
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-pink-50 text-pink-700 border border-pink-200/80">
              2 Videos / Day Consistency
            </span>
          </div>

          <h2 id="proof-modal-title" className="text-2xl sm:text-3xl font-extrabold text-gray-950 tracking-tight">
            Facebook Growth Case Study: 61,687,682 Views &amp; 225K+ Followers
          </h2>
          <p className="text-gray-600 text-sm sm:text-base mt-2 leading-relaxed max-w-3xl">
            Real analytics from Meta Creator Studio showing explosive organic growth generated through high-retention engaging content and strict posting consistency of{' '}
            <strong className="text-gray-950 font-semibold">2 videos every single day for 28 straight days</strong>.
          </p>
        </div>

        {/* Quick Highlights Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="bg-gray-50/90 border border-gray-200/80 rounded-2xl p-4">
            <div className="text-gray-500 text-[11px] uppercase font-mono tracking-wider">Total Views</div>
            <div className="text-2xl sm:text-3xl font-black text-gray-950 mt-1">61.68M</div>
            <div className="text-[11px] text-emerald-600 font-semibold mt-0.5">+1,542,191% vs prev</div>
          </div>

          <div className="bg-gray-50/90 border border-gray-200/80 rounded-2xl p-4">
            <div className="text-gray-500 text-[11px] uppercase font-mono tracking-wider">Unique Viewers</div>
            <div className="text-2xl sm:text-3xl font-black text-blue-600 mt-1">32.72M</div>
            <div className="text-[11px] text-gray-500 font-medium mt-0.5">32,723,376 people</div>
          </div>

          <div className="bg-gray-50/90 border border-gray-200/80 rounded-2xl p-4">
            <div className="text-gray-500 text-[11px] uppercase font-mono tracking-wider">Total Engagement</div>
            <div className="text-2xl sm:text-3xl font-black text-pink-600 mt-1">780,881</div>
            <div className="text-[11px] text-gray-500 font-medium mt-0.5">542K+ Reactions • 32K Shares</div>
          </div>

          <div className="bg-gray-50/90 border border-gray-200/80 rounded-2xl p-4">
            <div className="text-gray-500 text-[11px] uppercase font-mono tracking-wider">Posting Cadence</div>
            <div className="text-2xl sm:text-3xl font-black text-amber-600 mt-1">2 / Day</div>
            <div className="text-[11px] text-amber-700 font-medium mt-0.5">28 Days Consistency</div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap items-center gap-2 border-b border-gray-200 pb-4">
          {[
            { id: 'views' as const, label: 'Views & Viewers (61.6M)', icon: BarChart3 },
            { id: 'engagement' as const, label: 'Engagement (780K)', icon: MessageSquare },
            { id: 'messaging' as const, label: 'Inbound Messages (2,640)', icon: Mail },
            { id: 'playbook' as const, label: 'Execution Strategy', icon: Lightbulb },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                  isActive
                    ? 'bg-zinc-950 text-white shadow-sm'
                    : 'bg-white text-gray-700 border border-gray-200 hover:border-gray-400 hover:text-gray-950'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* TAB 1: Views Dashboard */}
        {activeTab === 'views' && (
          <div className="bg-gray-50/70 border border-gray-200/90 rounded-2xl p-5 sm:p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 pb-4">
              <div>
                <span className="text-xs font-mono text-gray-600 bg-white border border-gray-200 px-2.5 py-1 rounded-md">
                  Last 28 days: Sep 5 - Oct 2
                </span>
                <div className="text-2xl sm:text-3xl font-extrabold text-gray-950 mt-2">
                  61,687,682 Views
                </div>
                <div className="text-xs text-emerald-600 font-mono font-semibold mt-0.5">
                  +1,542,191,950.0% from previous 28 days
                </div>
              </div>

              <div className="flex items-center gap-2 bg-white border border-gray-200 px-3 py-1.5 rounded-full text-xs font-medium text-gray-700">
                <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" />
                <span>
                  Publishing activity: <strong className="text-gray-950">2 Videos / Day</strong>
                </span>
              </div>
            </div>

            {/* Chart Container */}
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-gray-500 font-mono">
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1.5">
                    <span className="w-3 h-0.5 bg-blue-600 inline-block" />
                    <span>Daily Views</span>
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="w-3 h-0.5 bg-pink-500 inline-block" />
                    <span>Publishing Activity (2/day)</span>
                  </span>
                </div>
                <span className="text-pink-600 font-semibold">Peak Day: 3,571,081 Views / 2 Videos</span>
              </div>

              <div className="bg-white p-4 rounded-xl border border-gray-200/90 relative">
                <svg className="w-full h-36" viewBox="0 0 500 130" fill="none">
                  <line x1="0" y1="20" x2="500" y2="20" stroke="#e5e7eb" strokeDasharray="3 3" />
                  <line x1="0" y1="65" x2="500" y2="65" stroke="#e5e7eb" strokeDasharray="3 3" />
                  <line x1="0" y1="110" x2="500" y2="110" stroke="#e5e7eb" />

                  <path
                    d="M 10 110 L 80 110 L 120 90 L 150 102 L 180 15 L 210 50 L 250 100 L 320 95 L 380 75 L 430 85 L 470 105 L 490 108"
                    stroke="#2563eb"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 10 110 L 80 110 L 120 90 L 150 102 L 180 15 L 210 50 L 250 100 L 320 95 L 380 75 L 430 85 L 470 105 L 490 108 L 490 110 L 10 110 Z"
                    fill="rgba(37, 99, 235, 0.1)"
                  />

                  <path
                    d="M 10 110 L 80 110 L 100 25 L 120 85 L 140 60 L 160 70 L 180 70 L 200 90 L 220 90 L 240 70 L 260 90 L 280 70 L 300 70 L 320 90 L 340 70 L 360 70 L 380 85 L 400 70 L 420 35 L 440 85 L 460 70 L 480 70 L 495 90"
                    stroke="#ec4899"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />

                  <circle cx="380" cy="75" r="4" fill="#2563eb" stroke="white" strokeWidth="2" />
                  <circle cx="380" cy="85" r="4" fill="#ec4899" stroke="white" strokeWidth="2" />
                </svg>

                <div className="flex justify-between text-[11px] font-mono text-gray-400 mt-2">
                  <span>Sep 5</span>
                  <span>Sep 10</span>
                  <span>Sep 15</span>
                  <span>Sep 20</span>
                  <span>Sep 25</span>
                  <span>Sep 30</span>
                </div>
              </div>
            </div>

            {/* Bottom 3 Detailed Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
              <div className="bg-white p-4 rounded-xl border border-gray-200/90">
                <div className="text-gray-500 text-xs font-medium">Viewers (Unique Reach)</div>
                <div className="text-2xl font-bold text-gray-950 mt-1">32,723,376</div>
                <div className="text-[11px] text-gray-500 mt-0.5">Individual Facebook Users</div>
              </div>

              <div className="bg-white p-4 rounded-xl border border-gray-200/90">
                <div className="text-gray-500 text-xs font-medium">3-second views</div>
                <div className="text-2xl font-bold text-emerald-600 mt-1">22,261,352</div>
                <div className="text-[11px] text-gray-500 mt-0.5">High hook conversion rate</div>
              </div>

              <div className="bg-white p-4 rounded-xl border border-gray-200/90">
                <div className="text-gray-500 text-xs font-medium">1-minute views</div>
                <div className="text-2xl font-bold text-gray-400 mt-1">0</div>
                <div className="text-[11px] text-pink-600 font-medium mt-0.5">100% Short-Form Reels Strategy</div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: Engagement Overview */}
        {activeTab === 'engagement' && (
          <div className="bg-gray-50/70 border border-gray-200/90 rounded-2xl p-5 sm:p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 pb-4">
              <div>
                <span className="text-xs font-mono text-gray-600 bg-white border border-gray-200 px-2.5 py-1 rounded-md">
                  Last 28 days: Sep 5 - Oct 2
                </span>
                <div className="text-2xl sm:text-3xl font-extrabold text-gray-950 mt-2">
                  780,881 Engagement
                </div>
                <div className="text-xs text-emerald-600 font-mono font-semibold mt-0.5">
                  +100.0% from previous 28 days
                </div>
              </div>

              <div className="bg-emerald-50 border border-emerald-200/80 px-3 py-1.5 rounded-full text-xs font-semibold text-emerald-700">
                ✓ 100% Organic Non-Paid Audience
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="bg-white p-4 rounded-xl border border-gray-200/90">
                <div className="text-gray-500 text-xs font-medium">Reactions</div>
                <div className="text-2xl font-bold text-gray-950 mt-1">542,695</div>
                <div className="text-[11px] text-gray-500 mt-0.5">Likes, Loves &amp; Laughs</div>
              </div>

              <div className="bg-white p-4 rounded-xl border border-gray-200/90">
                <div className="text-gray-500 text-xs font-medium">Comments</div>
                <div className="text-2xl font-bold text-blue-600 mt-1">6,448</div>
                <div className="text-[11px] text-gray-500 mt-0.5">Discussions &amp; Community replies</div>
              </div>

              <div className="bg-white p-4 rounded-xl border border-gray-200/90">
                <div className="text-gray-500 text-xs font-medium">Shares</div>
                <div className="text-2xl font-bold text-pink-600 mt-1">32,251</div>
                <div className="text-[11px] text-pink-600 mt-0.5">Direct peer-to-peer virality</div>
              </div>
            </div>

            <div className="bg-white p-4 rounded-xl border border-gray-200/90 space-y-2">
              <div className="flex justify-between items-center text-xs font-semibold text-gray-700">
                <span>By Content Type</span>
                <span className="text-blue-600 font-mono">Reel: 100%</span>
              </div>
              <div className="w-full bg-gray-100 h-2.5 rounded-full overflow-hidden">
                <div className="bg-blue-600 h-full w-full rounded-full" />
              </div>
              <p className="text-xs text-gray-500 pt-1">
                All 56 pieces of content published over the 28 days were vertical short-form Reels, capturing 100% of Facebook&apos;s algorithmic recommendation distribution.
              </p>
            </div>
          </div>
        )}

        {/* TAB 3: Messaging Conversations */}
        {activeTab === 'messaging' && (
          <div className="bg-gray-50/70 border border-gray-200/90 rounded-2xl p-5 sm:p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 pb-4">
              <div>
                <span className="text-xs font-mono text-gray-600 bg-white border border-gray-200 px-2.5 py-1 rounded-md">
                  Last 28 days: Sep 5 - Oct 2
                </span>
                <div className="text-2xl sm:text-3xl font-extrabold text-gray-950 mt-2">
                  2,640 Messaging conversations started
                </div>
                <div className="text-xs text-emerald-600 font-mono font-semibold mt-0.5">
                  +100.0% from previous 28 days
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-200/80 px-3 py-1.5 rounded-full text-xs font-semibold text-blue-700">
                Direct Community Inbound
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="bg-white p-4 rounded-xl border border-gray-200/90">
                <div className="text-gray-500 text-xs font-medium">Messaging Contacts</div>
                <div className="text-2xl font-bold text-gray-950 mt-1">2,616</div>
                <div className="text-[11px] text-gray-500 mt-0.5">Unique individuals</div>
              </div>

              <div className="bg-white p-4 rounded-xl border border-gray-200/90">
                <div className="text-gray-500 text-xs font-medium">New Contacts</div>
                <div className="text-2xl font-bold text-emerald-600 mt-1">2,640</div>
                <div className="text-[11px] text-gray-500 mt-0.5">100% brand new audience</div>
              </div>

              <div className="bg-white p-4 rounded-xl border border-gray-200/90">
                <div className="text-gray-500 text-xs font-medium">Returning Contacts</div>
                <div className="text-2xl font-bold text-gray-400 mt-1">0</div>
                <div className="text-[11px] text-gray-500 mt-0.5">Fresh inbound growth</div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-blue-50/70 border border-blue-200/80 text-xs sm:text-sm text-blue-900 leading-relaxed">
              <strong>Massive Audience Direct Connection:</strong> Over 2,640 prospective fans and viewers directly initiated conversations with the page inbox through viral CTA overlays in Reels during the 28-day campaign.
            </div>
          </div>
        )}

        {/* TAB 4: Execution Strategy */}
        {activeTab === 'playbook' && (
          <div className="bg-gray-50/70 border border-gray-200/90 rounded-2xl p-5 sm:p-6 space-y-4">
            <h3 className="text-lg font-bold text-gray-950 flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-pink-500" />
              <span>The 2 Core Pillars Behind 61.6M+ Views in 28 Days</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              <div className="bg-white p-4 rounded-xl border border-pink-200/80">
                <div className="text-pink-700 font-bold text-sm mb-1">
                  1. Relentless Posting Consistency: 2 Videos / Day
                </div>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  Maintained an unbroken posting rhythm of{' '}
                  <strong className="text-gray-900">exactly 2 videos every single day for 28 consecutive days</strong> (56 videos in total). This daily cadence trained the Meta algorithm to expect and reward steady viewer retention signals without audience fatigue.
                </p>
              </div>

              <div className="bg-white p-4 rounded-xl border border-blue-200/80">
                <div className="text-blue-700 font-bold text-sm mb-1">
                  2. High-Retention Engaging Content Engineering
                </div>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  Crafted rapid 3-second visual hooks that eliminated viewer drop-off (producing{' '}
                  <strong className="text-gray-900">22.2M+ 3-second views</strong>), combined with fast-paced loop transitions that prompted re-watches and drove{' '}
                  <strong className="text-gray-900">32,251 shares</strong>.
                </p>
              </div>
            </div>

            <div className="space-y-2 pt-2 text-xs sm:text-sm text-gray-700">
              <div className="flex items-start gap-2 bg-white p-3 rounded-xl border border-gray-200/80">
                <span className="text-emerald-600 font-bold">✓</span>
                <span>
                  <strong className="text-gray-950">Zero Paid Ad Spend ($0):</strong> 100% organic recommendation via Reels feed distribution.
                </span>
              </div>
              <div className="flex items-start gap-2 bg-white p-3 rounded-xl border border-gray-200/80">
                <span className="text-emerald-600 font-bold">✓</span>
                <span>
                  <strong className="text-gray-950">32,723,376 Viewers Reached:</strong> Over 32 million unique people watched the content.
                </span>
              </div>
              <div className="flex items-start gap-2 bg-white p-3 rounded-xl border border-gray-200/80">
                <span className="text-emerald-600 font-bold">✓</span>
                <span>
                  <strong className="text-gray-950">780,881 Engagements:</strong> Deep community interaction proving audience resonance, not just passive scrolling.
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Modal Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-gray-200">
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-zinc-950 hover:bg-zinc-800 text-white font-semibold px-5 py-2.5 rounded-full transition-all text-sm shadow-sm"
          >
            <span>Visit Facebook Page</span>
            <ExternalLink className="w-4 h-4" />
          </a>

          <button
            type="button"
            onClick={onClose}
            className="w-full sm:w-auto px-5 py-2.5 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-800 font-medium text-sm transition-colors cursor-pointer"
          >
            Close Breakdown
          </button>
        </div>
      </div>
    </div>
  );
}
