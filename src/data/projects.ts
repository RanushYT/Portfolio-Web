import type { ProjectItem } from '../types';

export type FilterCategory =
  | 'All'
  | 'Desktop & Apps'
  | 'AI & Bots'
  | 'Robotics & IoT'
  | 'Content & Growth';

export const FILTER_TABS: FilterCategory[] = [
  'All',
  'Desktop & Apps',
  'AI & Bots',
  'Robotics & IoT',
  'Content & Growth',
];

export type ProjectActionType =
  | 'lyrix'
  | 'external'
  | 'modal'
  | 'social-proof';

export interface ShowcaseProject {
  id: string;
  title: string;
  badge: string;
  filterCategory: Exclude<FilterCategory, 'All'>;
  description: string;
  techStack: string[];
  imageUrl?: string;
  images?: string[];
  visualType?: 'image' | 'social';
  actionType: ProjectActionType;
  externalUrl?: string;
  modalProject?: ProjectItem;
}

export const LINE_FOLLOWER_PROJECT: ProjectItem = {
  id: 'line-follower',
  category: 'university',
  title: 'Line Following Robot',
  description:
    'Designed and engineered an autonomous line follower robot built collaboratively with a 5-member engineering team, featuring precise sensor calibration and motor control logic.',
  tags: ['Robotics', 'Arduino / C++', 'Sensors', 'Team Project'],
  metaInfo: {
    team: 'Team of 5',
    focus: 'Autonomous Systems',
  },
  imageUrl:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuAiMWxzstpOCd-uGM9koB6PgCK57UKqQ04NFZj7HR6M8LvMyYmXtii9NA4mfFDKv8FZjJsiPBrvGa5b1F8jIS9n2nxa1nIM1PYR4nzeRyYooKdMl_txryJ8n3u7dvYPjkvbPSydY82wcSpaUjcuSapoS0ZNPtKgRx3-Dl3p0El9P624vztM_O-k3rilL1oO_dYt5xXYeJT_ZNXImd8IAOefla8KwshiaK966SSAwfPurmrAq26v18ZLfE_o3CGVajFdmT0Er5_ZzW2hUA',
  doodleCaption: 'Small Robots\nBig Possibilities ~',
  linkText: 'View Project Details',
  linkUrl: 'https://github.com/RanushYT/THE-LINE-FOLLOWING-CAR',
  details: {
    fullDescription:
      'The autonomous Line Following Robot was engineered at the University of Peradeniya as a team hardware-software initiative. It integrates custom IR sensor arrays with tuned PID control algorithms for rapid, high-speed line tracking across varying surface conditions.',
    keyFeatures: [
      'Multi-channel analog IR reflective sensor calibration',
      'Dual H-Bridge motor driver synchronization with PWM curve shaping',
      'PID tracking algorithm preventing overshoot at 90-degree junctions',
      'Fail-safe track re-acquisition routine',
    ],
    technologies: ['C++', 'Arduino Uno / Nano', 'TCRT5000 IR Sensors', 'L298N Motor Driver'],
    role: 'Sensor calibration algorithms, PID controller tuning, and chassis assembly',
    impact: 'Achieved sub-15ms loop reaction time with high track stability',
  },
};

export const DEFAULT_PROJECTS: ShowcaseProject[] = [
  {
    id: 'lyrix',
    title: 'LYRIX — Music Player & Lyrics Studio',
    badge: 'DESKTOP APP',
    filterCategory: 'Desktop & Apps',
    description:
      'A modern Windows desktop music experience that brings YouTube & YouTube Music playback together with real-time word-synced lyrics, floating overlays, and 4 full-screen modes.',
    techStack: ['Electron', 'React', 'TypeScript', 'WebSocket'],
    imageUrl: '/assets/lyrix/youtube-music.jpg',
    images: [
      '/assets/lyrix/youtube-music.jpg',
      '/assets/lyrix/karaoke-dark.jpg',
      '/assets/lyrix/karaoke-light.jpg',
      '/assets/lyrix/fullscreen-standard.jpg',
      '/assets/lyrix/fullscreen-kinetic-pop.jpg',
      '/assets/lyrix/fullscreen-focus-word.jpg',
      '/assets/lyrix/fullscreen-kinetic-poster.jpg',
    ],
    visualType: 'image',
    actionType: 'lyrix',
  },
  {
    id: 'leakage-ai',
    title: 'Leakage AI — Smart Expense Tracker',
    badge: 'AI | BOTS',
    filterCategory: 'AI & Bots',
    description:
      'An intuitive conversational AI platform that tracks and categorizes expenses via WhatsApp or Telegram, monitors budget leaks, and powers interactive spending challenges.',
    techStack: ['AI / LLM', 'WhatsApp & Telegram', 'Python / Node.js'],
    imageUrl: '/assets/leakage/dashboard.png',
    images: [
      '/assets/leakage/dashboard.png',
      '/assets/leakage/roast-my-wallet.png',
    ],
    visualType: 'image',
    actionType: 'external',
    externalUrl: 'https://github.com/RanushYT/leakage-tracker',
  },
  {
    id: 'line-follower',
    title: 'Line Following Robot',
    badge: 'ROBOTICS',
    filterCategory: 'Robotics & IoT',
    description:
      'Autonomous line follower robot built with a 5-member engineering team, featuring multi-channel IR sensor calibration and tuned PID motor control logic.',
    techStack: ['C++', 'Arduino', 'TCRT5000 IR', 'PID Control'],
    imageUrl: LINE_FOLLOWER_PROJECT.imageUrl,
    visualType: 'image',
    actionType: 'modal',
    modalProject: LINE_FOLLOWER_PROJECT,
  },
  {
    id: 'viral-content',
    title: 'Viral Facebook Community & Content',
    badge: 'SOCIAL MEDIA',
    filterCategory: 'Content & Growth',
    description:
      'Scaled a Facebook entertainment page from zero to 225,000+ followers and 61.6M+ organic views in 28 days with 2 short-form Reels per day.',
    techStack: ['61.6M+ Views', '225K+ Followers', 'Reels Strategy'],
    visualType: 'social',
    actionType: 'social-proof',
  },
];

const STORAGE_KEY = 'portfolio_projects_v1';

export function loadProjects(): ShowcaseProject[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROJECTS;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed as ShowcaseProject[];
    }
    return DEFAULT_PROJECTS;
  } catch {
    return DEFAULT_PROJECTS;
  }
}

export function saveProjects(projects: ShowcaseProject[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
  } catch {
    // Ignore storage quota errors
  }
}

export function resetProjects(): ShowcaseProject[] {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
  return DEFAULT_PROJECTS;
}
