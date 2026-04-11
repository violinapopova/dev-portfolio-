import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/constants';

export const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      const offset = 70; // Height of fixed navigation
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
    setIsMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 w-full z-50" style={{
      background: 'rgba(5, 5, 5, 0.3)',
      backdropFilter: 'blur(20px) saturate(180%)',
      WebkitBackdropFilter: 'blur(20px) saturate(180%)',
      borderBottom: '1px solid rgba(0, 245, 255, 0.18)',
      boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
    }}>
      <div className="max-w-6xl mx-auto px-6 h-[70px] flex justify-between items-center">
        <div className="flex items-center gap-2 font-mono text-cyan-neon">
          <span className="h-12 flex items-center text-4xl font-bold">&lt;</span>
          <img 
            src="/images/header-image.png" 
            alt="Violina Popova" 
            className="h-12 w-auto object-contain"
          />
          <span className="h-12 flex items-center text-4xl font-bold">/&gt;</span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex gap-8">
          {NAV_LINKS.map(link => (
            <a 
              key={link.name} 
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="font-mono text-sm text-gray-400 hover:text-cyan-neon hover:drop-shadow-[0_0_8px_rgba(0,245,255,0.45)] transition-all"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-cyan-neon"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMenuOpen && (
        <div className="md:hidden absolute w-full px-6 py-4 flex flex-col gap-4" style={{
          background: 'rgba(17, 17, 17, 0.4)',
          backdropFilter: 'blur(20px) saturate(180%)',
          WebkitBackdropFilter: 'blur(20px) saturate(180%)',
          borderBottom: '1px solid rgba(255, 0, 204, 0.22)',
          boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
        }}>
          {NAV_LINKS.map(link => (
            <a 
              key={link.name} 
              href={link.href}
              onClick={(e) => {
                handleNavClick(e, link.href);
                setIsMenuOpen(false);
              }}
              className="font-mono text-lg text-gray-300 hover:text-cyan-neon"
            >
              {link.name}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};

