import {
  ArrowRight,
  Github,
  Instagram,
  Linkedin,
  Mail,
  Phone,
} from 'lucide-react';

interface ContactSectionProps {
  onOpenMessageModal: () => void;
}

const CONTACT_CHANNELS = [
  {
    id: 'github',
    name: 'GitHub',
    href: 'https://github.com/RanushYT',
    icon: Github,
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/ranusha-sathsara-1726a2256/',
    icon: Linkedin,
  },
  {
    id: 'instagram',
    name: 'Instagram',
    href: 'https://instagram.com/ranush.sa',
    icon: Instagram,
  },
  {
    id: 'phone',
    name: 'Phone',
    href: 'tel:+94761810307',
    icon: Phone,
  },
  {
    id: 'email',
    name: 'Email',
    href: 'mailto:ranushasa05@gmail.com',
    icon: Mail,
  },
];

export default function ContactSection({ onOpenMessageModal }: ContactSectionProps) {
  return (
    <section id="contact" className="pt-12 pb-16 relative scroll-mt-24">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left Side: Editorial Heading & Primary Action */}
        <div className="lg:col-span-6 space-y-5">
          <span className="text-[11px] font-mono tracking-[0.2em] font-semibold text-gray-400 uppercase block">
            GET IN TOUCH
          </span>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-950 tracking-tight">
            Let&apos;s Connect
          </h2>

          <p className="text-gray-600 text-sm sm:text-base leading-relaxed max-w-lg">
            I&apos;m always open to discussing new opportunities, collaborating on interesting
            projects, or just having a chat about technology, design, or football.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onOpenMessageModal}
              className="inline-flex items-center gap-2 bg-zinc-950 hover:bg-zinc-800 text-white font-semibold px-6 py-3 rounded-full transition-all duration-200 shadow-sm hover:shadow-md cursor-pointer group"
            >
              <span>Send a Message</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>

            <div className="flex items-center gap-2 text-xs text-gray-500">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span>Available for collaborations</span>
            </div>
          </div>
        </div>

        {/* Right Side: Simple CONNECT Link List */}
        <div className="lg:col-span-6 lg:pl-12 pt-2">
          <h3 className="text-xs font-bold tracking-[0.16em] uppercase text-gray-950 mb-4">
            CONNECT
          </h3>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-3 lg:block lg:space-y-3.5">
            {CONTACT_CHANNELS.map((channel) => {
              const Icon = channel.icon;
              const isExternal = channel.href.startsWith('http');

              return (
                <li key={channel.id}>
                  <a
                    href={channel.href}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noopener noreferrer' : undefined}
                    className="inline-flex items-center gap-3 text-base text-gray-600 hover:text-gray-950 transition-colors group"
                  >
                    <Icon className="w-4 h-4 text-gray-500 group-hover:text-gray-950 transition-colors shrink-0" />
                    <span className="font-medium">{channel.name}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
