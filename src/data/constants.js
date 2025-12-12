import { Code, Cpu, Terminal, Globe, Shield } from 'lucide-react';

export const NAV_LINKS = [
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Speaking', href: '#speaking' },
  { name: 'Contact', href: '#contact' },
];

export const SKILLS = [
  { name: 'JavaScript', icon: Code },
  { name: 'React', icon: Cpu },
  { name: 'Node.js', icon: Terminal },
  { name: 'Python', icon: Terminal },
  { name: 'HTML5', icon: Globe },
  { name: 'Security', icon: Shield },
];

export const PROJECTS = [
  {
    title: "Cyber Security Dashboard",
    tech: "React // D3.js // Firebase",
    desc: "A real-time threat monitoring dashboard designed for enterprise security teams.",
    id: "01"
  },
  {
    title: "E-Commerce API",
    tech: "Node.js // Express // MongoDB",
    desc: "Scalable REST API handling payments, inventory, and user authentication.",
    id: "02"
  },
  {
    title: "Portfolio v1",
    tech: "HTML // SCSS // Vanilla JS",
    desc: "My previous portfolio site featuring WebGL experiments.",
    id: "03"
  }
];

export const TALKS = [
  {
    title: "Demystifying WebGL",
    date: "Nov 2023",
    event: "JSConf, Berlin",
    type: "Replay"
  },
  {
    title: "Hacking the DOM",
    date: "Aug 2023",
    event: "Frontend Love, AMS",
    type: "Slides"
  },
  {
    title: "Future of CSS Vars",
    date: "Mar 2023",
    event: "CSS Day, Virtual",
    type: "Replay"
  }
];

