import { useState } from 'react';
import { NAV_LINKS, SITE } from '../../data/constants';
import { useScrollSpy } from '../../hooks/useScrollSpy';

const SECTION_IDS = NAV_LINKS.map((l) => l.section);

export function LiquidNavigation() {
  const [menuOpen, setMenuOpen] = useState(false);
  const active = useScrollSpy(SECTION_IDS);

  const scrollTo = (href: string) => {
    const id = href.replace('#', '');
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 glass transition-[background,box-shadow] duration-300">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <button
            type="button"
            onClick={() => scrollTo('#hero')}
            className="flex items-center gap-2 group bg-transparent border-0 cursor-pointer"
          >
            <div className="w-10 h-10 rounded-xl liquid-gradient-bg flex items-center justify-center font-bold text-sm text-base float-slow">
              {SITE.initials}
            </div>
            <span className="font-syne font-bold text-lg hidden sm:block liquid-gradient">
              {SITE.name}
            </span>
          </button>

          <div className="hidden md:flex items-center gap-8 font-mono text-sm">
            {NAV_LINKS.map((link) => (
              <button
                key={link.section}
                type="button"
                onClick={() => scrollTo(link.href)}
                className={`nav-link bg-transparent border-0 cursor-pointer font-mono text-sm ${
                  active === link.section ? 'active' : ''
                }`}
              >
                {link.name}
              </button>
            ))}
          </div>

          <button
            type="button"
            className={`hamburger md:hidden relative z-[70] ${menuOpen ? 'active' : ''}`}
            aria-label="Toggle menu"
            onClick={() => setMenuOpen((o) => !o)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </nav>

      <div
        className={`mobile-menu flex flex-col items-center justify-center gap-8 md:hidden ${
          menuOpen ? 'open' : ''
        }`}
      >
        {NAV_LINKS.map((link, i) => (
          <button
            key={link.section}
            type="button"
            onClick={() => scrollTo(link.href)}
            className={`text-3xl font-syne font-bold transition ${
              i === 0 ? 'liquid-gradient' : 'text-white/60 hover:text-cyan-neon'
            }`}
          >
            {link.name}
          </button>
        ))}
      </div>
    </>
  );
}
