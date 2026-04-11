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
    yearsRn: 8,
    appsShipped: 15,
    conferences: 8,
    countries: 8,
  },
  footerTag: 'Portfolio by Violina Popova',
};

export const NAV_LINKS: NavLink[] = [
  { name: 'Home', href: '#hero', section: 'hero' },
  { name: 'About', href: '#about', section: 'about' },
  { name: 'Expertise', href: '#expertise', section: 'expertise' },
  { name: 'Projects', href: '#projects', section: 'projects' },
  { name: 'Speaking', href: '#speaking', section: 'speaking' },
  { name: 'Contact', href: '#contact', section: 'contact' },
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
    title: 'Cyber Security Dashboard',
    desc:
      'A real-time threat monitoring dashboard designed for enterprise security teams. Built with React, D3.js, and Firebase.',
    tech: ['React', 'D3.js', 'Firebase', 'TypeScript'],
    emoji: '🛡️',
    color: 'cyan',
  },
  {
    id: 'p2',
    title: 'E-Commerce API',
    desc:
      'Scalable REST API handling payments, inventory, and user authentication with Node.js, Express, and MongoDB.',
    tech: ['Node.js', 'Express', 'MongoDB'],
    emoji: '🛒',
    color: 'magenta',
  },
  {
    id: 'p3',
    title: 'Portfolio v1',
    desc: 'Previous portfolio featuring WebGL experiments and bold visual design.',
    tech: ['HTML', 'SCSS', 'Vanilla JS'],
    emoji: '✨',
    color: 'cyan',
  },
  {
    id: 'p4',
    title: 'Frontend Queens',
    desc:
      'Community platform for hands-on learning, live coding workshops, and webinars for women in frontend.',
    tech: ['React', 'Community', 'Education'],
    emoji: '👑',
    color: 'magenta',
  },
  {
    id: 'p5',
    title: 'Cross-Platform Apps',
    desc:
      'Production mobile and web experiences with shared architecture, performance budgets, and accessible UI.',
    tech: ['React Native', 'React', 'TypeScript'],
    emoji: '📲',
    color: 'cyan',
  },
  {
    id: 'p6',
    title: 'Experimentation Stack',
    desc:
      'Feature flags and A/B testing infrastructure helping teams ship with confidence on web and native.',
    tech: ['React', 'Analytics', 'RN'],
    emoji: '📊',
    color: 'magenta',
  },
];

export const GALLERY_IMAGES: GalleryImage[] = [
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
    size: 'medium',
  },
  {
    src: '/images/gallery/react-native-london.png',
    alt: 'React Native London',
    event: 'React Native London 2025',
    size: 'medium',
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
    size: 'medium',
  },
  {
    src: '/images/gallery/react-universe.jpg',
    alt: 'React Universe',
    event: 'React Universe Wroclaw 2025',
    size: 'large',
  },
  {
    src: '/images/gallery/react-paris.jpg',
    alt: 'React Paris',
    event: 'React Paris 2025',
    size: 'medium',
  },
  {
    src: '/images/gallery/rtc.jpg',
    alt: 'RTC.ON Krakow',
    event: 'RTC.ON Conference Krakow 2024',
    size: 'medium',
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
