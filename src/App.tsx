import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AmbientBackground } from './components/liquid/AmbientBackground';
import { LiquidNavigation } from './components/liquid/LiquidNavigation';
import { LiquidHero } from './components/liquid/LiquidHero';
import { LiquidAbout } from './components/liquid/LiquidAbout';
import { LiquidCommunity } from './components/liquid/LiquidCommunity';
import { LiquidExpertise } from './components/liquid/LiquidExpertise';
import { LiquidProjects } from './components/liquid/LiquidProjects';
import { LiquidSpeaking } from './components/liquid/LiquidSpeaking';
import { LiquidContact } from './components/liquid/LiquidContact';
import { LiquidFooter } from './components/liquid/LiquidFooter';
import './App.css';

const PATH_TO_SECTION: Record<string, string> = {
  '/': '#hero',
  '/about': '#about',
  '/community': '#community',
  '/expertise': '#expertise',
  '/skills': '#expertise',
  '/projects': '#projects',
  '/speaking': '#speaking',
  '/contact': '#contact',
};

function HomePage() {
  const location = useLocation();

  useEffect(() => {
    const hash = PATH_TO_SECTION[location.pathname];
    if (hash) {
      window.requestAnimationFrame(() => {
        document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
  }, [location.pathname]);

  return (
    <>
      <LiquidHero />
      <div className="section-sep" />
      <LiquidSpeaking />
      <div className="section-sep" />
      <LiquidAbout />
      <div className="section-sep" />
      <LiquidCommunity />
      <div className="section-sep" />
      <LiquidProjects />
      <div className="section-sep" />
      <LiquidExpertise />
      <div className="section-sep" />
      <LiquidContact />
    </>
  );
}

export default function App() {
  return (
    <div className="min-h-full bg-base text-white font-sans text-base antialiased overflow-x-hidden selection:bg-cyan-neon/30 selection:text-white relative">
      <AmbientBackground />
      <LiquidNavigation />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<HomePage />} />
        <Route path="/community" element={<HomePage />} />
        <Route path="/expertise" element={<HomePage />} />
        <Route path="/skills" element={<HomePage />} />
        <Route path="/projects" element={<HomePage />} />
        <Route path="/speaking" element={<HomePage />} />
        <Route path="/contact" element={<HomePage />} />
      </Routes>
      <LiquidFooter />
    </div>
  );
}
