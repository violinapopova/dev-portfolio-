import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { NAV_LINKS, SITE, type NavLink } from '../../data/constants';
import { useScrollSpy } from '../../hooks/useScrollSpy';

const SECTION_IDS = NAV_LINKS.map((l) => l.section);

function pathFor(link: NavLink): string {
  return link.section === 'hero' ? '/' : `/${link.section}`;
}

export function LiquidNavigation() {
  const [menuOpen, setMenuOpen] = useState(false);
  const active = useScrollSpy(SECTION_IDS);
  const navigate = useNavigate();
  const location = useLocation();
  const go = (link: NavLink) => {
    setMenuOpen(false);
    const path = pathFor(link);
    if (location.pathname === path) {
      document.getElementById(link.section)?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    navigate(path);
  };

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 glass transition-[background,box-shadow] duration-300">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <button
            type="button"
            onClick={() => go({ name: 'Home', href: '#hero', section: 'hero' })}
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
                onClick={() => go(link)}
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
            onClick={() => go(link)}
            className={`text-3xl font-syne font-bold transition ${
              i === 0 ? 'liquid-gradient' : 'text-white/50 hover:text-cyan-neon'
            }`}
          >
            {link.name}
          </button>
        ))}
      </div>
    </>
  );
}
