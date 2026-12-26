import { Code, Cpu, Terminal, Globe, Shield, LucideIcon } from 'lucide-react';

export interface NavLink {
  name: string;
  href: string;
  section: string;
}

export interface Skill {
  name: string;
  icon: LucideIcon;
}

export interface Project {
  title: string;
  tech: string;
  desc: string;
  id: string;
}

export interface Talk {
  title: string;
  date: string;
  event: string;
  category: 'talk' | 'workshop';
  type: 'Replay' | 'Slides';
  link: string | null;
}

export interface GalleryImage {
  src: string;
  alt: string;
  event: string;
  size: 'small' | 'medium' | 'large';
}

export interface LiquidProject {
  id: string;
  title: string;
  desc: string;
  tech: string[];
  emoji: string;
  color: 'cyan' | 'magenta';
  demoUrl?: string;
  sourceUrl?: string;
}

export interface ExpertiseItem {
  emoji: string;
  name: string;
}

export const SITE = {
  name: 'Violina Popova',
  initials: 'VP',
  roleTagline: 'Software Developer & Public Speaker',
  heroSubtitle:
    'Crafting cross-platform experiences with performance, structure, and care.',
  heroLine: '— Speaker at international conferences across Europe —',
  aboutBio: `I'm a software developer focused on building cross-platform applications with performant, well-structured code and thoughtful UX. I co-founded Frontend Queens, where we create space for women to grow through hands-on learning, live coding, and shared experience. When I'm not shipping products, I'm on stage sharing what I've learned.`,
  counters: {
    yearsRn: 11,
    appsShipped: 50,
    conferences: 10,
    countries: 8,
  },
  footerTag: 'Portfolio by Violina Popova',
};

export const NAV_LINKS: NavLink[] = [
  { name: 'Home', href: '#hero', section: 'hero' },
  { name: 'Speaking', href: '#speaking', section: 'speaking' },
  { name: 'About', href: '#about', section: 'about' },
  { name: 'Community', href: '#community', section: 'community' },
  { name: 'Projects', href: '#projects', section: 'projects' },
  { name: 'Expertise', href: '#expertise', section: 'expertise' },
  { name: 'Contact', href: '#contact', section: 'contact' },
];

export const COMMUNITY_SESSIONS: { title: string; youtubeId: string }[] = [
  {
    title: 'Design Patterns Study Group Session 1: Foundational Creational Patterns & Component Logic',
    youtubeId: '066TCgUQDkE',
  },
  {
    title: 'Design Patterns Study Group Session 2: Managing Relationships & Communication',
    youtubeId: 'hmoiFxCaPDY',
  },
  {
    title: 'Build Your Own Chatbot with React Native, Expo & Gemini AI',
    youtubeId: 'oXNhXEjWGJk',
  },
  {
    title: 'Build a Restaurant Recommendations App with React Native, Expo & Firebase — Part 1',
    youtubeId: 'AAD3QeB1IBI',
  },
  {
    title: 'Build a Restaurant Recommendations App with React Native, Expo & Firebase — Part 2',
    youtubeId: 'XhT7bm24oWQ',
  },
];

export const EXPERTISE_ITEMS: ExpertiseItem[] = [
  { emoji: '⚛️', name: 'React' },
  { emoji: '📱', name: 'React Native' },
  { emoji: '🔷', name: 'TypeScript' },
  { emoji: '📦', name: 'Node.js' },
  { emoji: '🌐', name: 'Web Platform' },
  { emoji: '🔐', name: 'Security' },
  { emoji: '🎭', name: 'Animations' },
  { emoji: '👆', name: 'Gestures' },
  { emoji: '🧭', name: 'Navigation' },
  { emoji: '🚀', name: 'Performance' },
];

export const CONFERENCE_TOPICS: string[] = [
  'React Realtime: Web & Native',
  'Experimentation & A/B Testing in RN',
  'Effect TS & Side Effects in React',
  'Cross-Platform Architecture',
  'Mobile Performance Patterns',
  'The Future of Cross-Platform UI',
];

export const LIQUID_PROJECTS: LiquidProject[] = [
  {
    id: 'p1',
    title: 'Ask Clara',
    desc:
      'Accessible AI companion that explains suspicious messages in plain language: a risk level, warning signs, and one safest next step. A Strands agent on Amazon Bedrock returns structured output, validated end to end so a bad model response never reaches the person asking for help.',
    tech: ['Next.js', 'Strands Agents', 'Amazon Bedrock', 'Zod'],
    emoji: '🛡️',
    color: 'cyan',
    sourceUrl: 'https://github.com/frontendqueens/Ask-Clara',
  },
  {
    id: 'p2',
    title: 'Lumina Flow',
    desc:
      'On-device wellness app: mood check-ins, journaling, guided breathing, and streaks. Zustand slices persist locally; Reanimated drives the motion without a backend.',
    tech: ['React Native', 'Expo', 'TypeScript', 'Reanimated'],
    emoji: '🌙',
    color: 'magenta',
    sourceUrl: 'https://github.com/violinapopova/lumina-flow',
  },
  {
    id: 'p3',
    title: 'React Native Wallet',
    desc:
      'Cross-platform expense tracker with Clerk auth and a small Express API. Income and expenses are stored per user in Postgres on Neon.',
    tech: ['React Native', 'Expo', 'Express', 'PostgreSQL'],
    emoji: '👛',
    color: 'cyan',
    sourceUrl: 'https://github.com/violinapopova/react-native-wallet',
  },
];

export const GALLERY_IMAGES: GalleryImage[] = [
  {
    src: '/images/gallery/react-day-berlin.jpg',
    alt: 'React Day Berlin',
    event: 'React Day Berlin · Berlin, Germany 2026',
    size: 'large',
  },
  {
    src: '/images/gallery/heapcon.jpg',
    alt: 'Heapcon Belgrade',
    event: 'Heapcon · Belgrade, Serbia 2026',
    size: 'large',
  },
  {
    src: '/images/gallery/react-advanced-london-2026.jpg',
    alt: 'React Advanced London 2026',
    event: 'React Advanced London · London, UK 2026',
    size: 'large',
  },
  {
    src: '/images/gallery/next-app-devcon.jpg',
    alt: 'next.app devCon Berlin',
    event: 'next.app devCon · Berlin, Germany 2026',
    size: 'medium',
  },
  {
    src: '/images/gallery/react-alicante.png',
    alt: 'React Alicante',
    event: 'React Alicante · Alicante, Spain 2026',
    size: 'medium',
  },
  {
    src: '/images/gallery/react-summit-amsterdam.jpg',
    alt: 'React Summit Amsterdam',
    event: 'React Summit · Amsterdam, Netherlands 2026',
    size: 'small',
  },
  {
    src: '/images/gallery/plovdiv-conf.JPG',
    alt: 'Plovdiv Conf',
    event: 'Plovdiv Conf · Plovdiv, Bulgaria 2026',
    size: 'small',
  },
  {
    src: '/images/gallery/web-day-milan.jpg',
    alt: 'Web Day Conf Milan',
    event: 'Web Day Conf · Milan, Italy 2026',
    size: 'large',
  },
  {
    src: '/images/gallery/react-advanced-london.jpg',
    alt: 'React Advanced London',
    event: 'React Advanced London 2025',
    size: 'small',
  },
  {
    src: '/images/gallery/react-native-london.png',
    alt: 'React Native London',
    event: 'React Native London 2025',
    size: 'small',
  },
  {
    src: '/images/gallery/WT_Skopje.jpg',
    alt: 'WhatTheStack',
    event: 'WhatTheStack Skopje 2025',
    size: 'small',
  },
  {
    src: '/images/gallery/whatthestack.jpg',
    alt: 'WhatTheStack',
    event: 'WhatTheStack Skopje 2025',
    size: 'small',
  },
  {
    src: '/images/gallery/react-universe.jpg',
    alt: 'React Universe',
    event: 'React Universe Wroclaw 2025',
    size: 'small',
  },
  {
    src: '/images/gallery/react-paris.jpg',
    alt: 'React Paris',
    event: 'React Paris 2025',
    size: 'small',
  },
  {
    src: '/images/gallery/rtc-on.JPG',
    alt: 'RTC.ON Krakow',
    event: 'RTC.ON Conference Krakow 2024',
    size: 'large',
  },
];

export const SKILLS: Skill[] = [
  { name: 'JavaScript', icon: Code },
  { name: 'React', icon: Cpu },
  { name: 'Node.js', icon: Terminal },
  { name: 'Python', icon: Terminal },
  { name: 'HTML5', icon: Globe },
  { name: 'Security', icon: Shield },
];

export const PROJECTS: Project[] = [
  {
    title: 'Cyber Security Dashboard',
    tech: 'React // D3.js // Firebase',
    desc: 'A real-time threat monitoring dashboard designed for enterprise security teams.',
    id: '01',
  },
  {
    title: 'E-Commerce API',
    tech: 'Node.js // Express // MongoDB',
    desc: 'Scalable REST API handling payments, inventory, and user authentication.',
    id: '02',
  },
  {
    title: 'Portfolio v1',
    tech: 'HTML // SCSS // Vanilla JS',
    desc: 'My previous portfolio site featuring WebGL experiments.',
    id: '03',
  },
];

export const TALKS: Talk[] = [
  {
    title: 'Controlling Async Chaos in React with Effect-TS',
    date: 'Dec 2026',
    event: 'React Day Berlin | Berlin, Germany',
    category: 'talk',
    type: 'Replay',
    link: null,
  },
  {
    title: 'Is Your App Guessing? Let Data Decide!',
    date: 'Nov 2026',
    event: 'Heapcon | Belgrade, Serbia',
    category: 'talk',
    type: 'Replay',
    link: null,
  },
  {
    title: 'Controlling Async Chaos in React with Effect-TS',
    date: 'Oct 2026',
    event: 'React Advanced London Conference | London, UK',
    category: 'talk',
    type: 'Replay',
    link: null,
  },
  {
    title: "Zero to First Frame: Inside Your React Native App's Startup Flow",
    date: 'Oct 2026',
    event: 'next.app devCon | Berlin, Germany',
    category: 'talk',
    type: 'Replay',
    link: null,
  },
  {
    title: 'Data vs. Gut in React Native: Shipping Features When Metrics and Instincts Clash',
    date: 'Oct 2026',
    event: 'next.app devCon | Berlin, Germany',
    category: 'talk',
    type: 'Replay',
    link: null,
  },
  {
    title: 'Controlling Async Chaos in React with Effect-TS',
    date: '2026',
    event: 'React Alicante | Alicante, Spain',
    category: 'talk',
    type: 'Replay',
    link: null,
  },
  {
    title: 'Stop Guessing Your API: Contract-First React with OpenAPI',
    date: '2026',
    event: 'WeAreDevelopers World Congress · Curated | Berlin, Germany',
    category: 'talk',
    type: 'Replay',
    link: null,
  },
  {
    title: 'Stop Guessing Your API: Contract-First React with OpenAPI',
    date: '2026',
    event: 'React Summit | Amsterdam, Netherlands',
    category: 'talk',
    type: 'Replay',
    link: null,
  },
  {
    title: 'Abstraction Gravity: We Trained the AI on Our Worst Components',
    date: '2026',
    event: 'Plovdiv Conf | Plovdiv, Bulgaria',
    category: 'talk',
    type: 'Replay',
    link: null,
  },
  {
    title: 'Rethinking React: Bridging Web to Mobile with React Native',
    date: '2026',
    event: 'Web Day Conf | Milan, Italy',
    category: 'talk',
    type: 'Replay',
    link: null,
  },
  {
    title: 'React Realtime: From Sockets to Streams (Web and Native)',
    date: 'Nov 2025',
    event: 'React Advanced London Conference | London, UK',
    category: 'talk',
    type: 'Replay',
    link: 'https://gitnation.com/contents/react-realtime-from-sockets-to-streams-web-and-native',
  },
  {
    title: 'From Guesswork to Growth: Hands-On Experimentation in React Native',
    date: 'Nov 2025',
    event: 'React Native London Conference | London, UK',
    category: 'workshop',
    type: 'Replay',
    link: null,
  },
  {
    title: 'Mastering Side Effects in React with Effect TS: A Functional Approach to UI Logic',
    date: 'Oct 2025',
    event: 'International JavaScript Conference | Munich, Germany',
    category: 'talk',
    type: 'Replay',
    link: null,
  },
  {
    title: 'Is Your App Guesswork? A/B Testing the Truth on Web and Mobile',
    date: 'Oct 2025',
    event: 'International JavaScript Conference | Munich, Germany',
    category: 'talk',
    type: 'Replay',
    link: null,
  },
  {
    title: "Don't Be Fooled: What Every Web Developer Needs to Know About React Native",
    date: 'Sep 2025',
    event: 'WhatTheStack Conference | Skopje, North Macedonia',
    category: 'talk',
    type: 'Replay',
    link: 'https://www.youtube.com/watch?v=vhFazIT2-MY',
  },
  {
    title: 'Is Your App Guesswork? A/B Testing the Truth in React Native',
    date: 'Sep 2025',
    event: 'React Universe Conf | Wroclaw, Poland',
    category: 'talk',
    type: 'Replay',
    link: 'https://www.youtube.com/watch?v=XZjnxHCnGI0',
  },
  {
    title: 'A Tale of Two Components: Mastering A/B Testing in React',
    date: 'Mar 2025',
    event: 'React Paris | Paris, France',
    category: 'talk',
    type: 'Slides',
    link: 'https://www.youtube.com/watch?v=LzCEfzHh8Eo',
  },
  {
    title: 'Real-Time Video Streaming with WebSockets in React Native',
    date: 'Sep 2024',
    event: 'RTC.ON Conference | Krakow, Poland',
    category: 'talk',
    type: 'Replay',
    link: 'https://www.youtube.com/watch?v=YIpBWzCDlJo',
  },
];

/** Parse year from talk date e.g. "Nov 2025" -> "2025" */
function talkYear(date: string): string {
  const m = date.match(/\d{4}/);
  return m ? m[0] : date;
}

/** Short city label from event string */
function talkCity(event: string): string {
  const parts = event.split('|');
  return parts.length > 1 ? parts[1].trim() : event.split(',')[0]?.trim() ?? '';
}

/** Emoji flag hint from location (lightweight) */
function talkEmoji(event: string): string {
  if (/UK|London/i.test(event)) return '🇬🇧';
  if (/Germany|Munich/i.test(event)) return '🇩🇪';
  if (/Macedonia|Skopje/i.test(event)) return '🇲🇰';
  if (/Poland|Wroclaw|Krakow/i.test(event)) return '🇵🇱';
  if (/France|Paris/i.test(event)) return '🇫🇷';
  if (/Italy|Milan/i.test(event)) return '🇮🇹';
  if (/Bulgaria|Plovdiv/i.test(event)) return '🇧🇬';
  if (/Netherlands|Amsterdam/i.test(event)) return '🇳🇱';
  if (/Spain|Alicante/i.test(event)) return '🇪🇸';
  if (/Berlin/i.test(event)) return '🇩🇪';
  if (/Serbia|Belgrade/i.test(event)) return '🇷🇸';
  return '📍';
}

export interface TimelineTalk {
  year: string;
  name: string;
  city: string;
  talk: string;
  emoji: string;
}

export const SPEAKING_TIMELINE: TimelineTalk[] = TALKS.map((t) => ({
  year: talkYear(t.date),
  name: t.event.split('|')[0]?.trim() ?? t.event,
  city: talkCity(t.event),
  talk: t.title,
  emoji: talkEmoji(t.event),
}));
