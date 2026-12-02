import { useState } from 'react';
import { Code2, Sparkles, Users, Wrench } from 'lucide-react';

const SKILL_GROUPS = [
  {
    index: '01',
    shortTitle: 'Coding',
    title: 'Coding & Logic',
    subtitle: 'Turning ideas into reliable, working software.',
    icon: Code2,
    skills: [
      'Coding',
      'TypeScript',
      'React',
      'Python',
      'C / C++',
      'DSA Foundations',
      'HTML / CSS',
      'Rapid Prototyping',
    ],
  },
  {
    index: '02',
    shortTitle: 'Tools',
    title: 'Tools & Technologies',
    subtitle: 'The frameworks, APIs, and tools I build with.',
    icon: Wrench,
    skills: [
      'Electron',
      'Vite',
      'OpenAI API',
      'Gemini Integration',
      'LangChain',
      'WebSocket',
      'Git',
      'VS Code',
    ],
  },
  {
    index: '03',
    shortTitle: 'Soft Skills',
    title: 'Soft Skills',
    subtitle: 'How I collaborate, lead, and deliver with teams.',
    icon: Users,
    skills: [
      'Leadership',
      'Teamwork',
      'Communication',
      'Problem Solving',
      'Time Management',
      'Adaptability',
      'Critical Thinking',
    ],
  },
  {
    index: '04',
    shortTitle: 'Strengths',
    title: 'Interests & Strengths',
    subtitle: 'Creative and technical areas that keep me building.',
    icon: Sparkles,
    skills: [
      'AI Automation',
      'System Design',
      'Content Creation',
      'Social Media Growth',
      'Community Building',
      'Video Production',
    ],
  },
];

export default function SkillsSection() {
  const [mobileActiveIdx, setMobileActiveIdx] = useState(0);
  const activeMobileGroup = SKILL_GROUPS[mobileActiveIdx];
  const MobileIcon = activeMobileGroup.icon;

  return (
    <section
      id="skills"
      className="pt-12 border-b border-gray-200/70 relative pb-12 md:pb-16 scroll-mt-24"
    >
      {/* Centered Section Header */}
      <div className="text-center max-w-2xl mx-auto space-y-2.5 mb-7 md:mb-10">
        <span className="text-[11px] font-mono tracking-[0.2em] font-semibold text-gray-400 uppercase block">
          MY TOOLKIT
        </span>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-950 tracking-tight">
          Skills
        </h2>
        <p className="text-gray-500 text-sm sm:text-base leading-relaxed">
          A mix of coding fundamentals, modern tools, and soft skills that help me build, lead, and collaborate effectively.
        </p>
      </div>

      {/* Mobile-Only Compact Tabbed Skills View */}
      <div className="md:hidden space-y-4">
        <div className="flex flex-wrap items-center justify-center gap-2">
          {SKILL_GROUPS.map((group, idx) => {
            const isActive = idx === mobileActiveIdx;
            return (
              <button
                key={group.index}
                type="button"
                onClick={() => setMobileActiveIdx(idx)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                  isActive
                    ? 'bg-zinc-950 text-white shadow-sm'
                    : 'bg-white text-gray-700 border border-gray-200'
                }`}
              >
                {group.shortTitle}
              </button>
            );
          })}
        </div>

        <article className="bg-white rounded-2xl border border-gray-200/90 p-5 shadow-xs space-y-4">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gray-100 border border-gray-200/80 flex items-center justify-center text-gray-800 shrink-0">
                <MobileIcon className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-bold text-base text-gray-950 leading-snug">
                  {activeMobileGroup.title}
                </h3>
                <p className="text-xs text-gray-500 mt-0.5">
                  {activeMobileGroup.subtitle}
                </p>
              </div>
            </div>
            <span className="font-mono text-xs text-gray-400 tracking-widest shrink-0 pt-0.5">
              {activeMobileGroup.index}
            </span>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {activeMobileGroup.skills.map((skill) => (
              <span
                key={skill}
                className="px-3 py-1 bg-gray-50 text-gray-800 text-xs font-medium rounded-full border border-gray-200/90"
              >
                {skill}
              </span>
            ))}
          </div>
        </article>
      </div>

      {/* Desktop 2x2 Clean Editorial Skills Grid (unchanged) */}
      <div className="hidden md:grid md:grid-cols-2 gap-5">
        {SKILL_GROUPS.map((group) => {
          const Icon = group.icon;
          return (
            <article
              key={group.index}
              className="bg-white rounded-2xl border border-gray-200/90 p-6 sm:p-7 shadow-xs hover:shadow-md hover:border-gray-300 transition-all duration-200 flex flex-col justify-between space-y-5"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-gray-100 border border-gray-200/80 flex items-center justify-center text-gray-800 shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-gray-950 leading-snug">
                      {group.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
                      {group.subtitle}
                    </p>
                  </div>
                </div>
                <span className="font-mono text-xs text-gray-400 tracking-widest shrink-0 pt-1">
                  {group.index}
                </span>
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3.5 py-1.5 bg-gray-50 hover:bg-zinc-950 hover:text-white text-gray-800 text-xs font-medium rounded-full border border-gray-200/90 transition-colors duration-200 cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
