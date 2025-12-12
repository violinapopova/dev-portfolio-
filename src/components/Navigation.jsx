import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/constants';

export const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full bg-[#050505]/90 backdrop-blur-md border-b border-[#e60bb6]/10 z-50">
      <div className="max-w-6xl mx-auto px-6 h-[70px] flex justify-between items-center">
        <div className="font-mono font-bold text-xl text-[#e60bb6] tracking-wider">
          &lt;ViolinaPopova /&gt;
        </div>

        {/* Desktop Nav */}
        {/* <div className="hidden md:flex gap-8">
          {NAV_LINKS.map(link => (
            <a 
              key={link.name} 
              href={link.href}
              className="font-mono text-sm text-gray-400 hover:text-[#e60bb6] hover:drop-shadow-[0_0_8px_rgba(230,11,182,0.8)] transition-all"
            >
              {link.name}
            </a>
          ))}
        </div> */}

        {/* Mobile Menu Button */}
        {/* <button 
          className="md:hidden text-[#e60bb6]"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <X /> : <Menu />}
        </button> */}
      </div>

      {/* Mobile Menu Dropdown */}
      {/* {isMenuOpen && (
        <div className="md:hidden bg-[#111] border-b border-[#e60bb6]/20 absolute w-full px-6 py-4 flex flex-col gap-4">
          {NAV_LINKS.map(link => (
            <a 
              key={link.name} 
              href={link.href}
              className="font-mono text-lg text-gray-300 hover:text-[#e60bb6]"
              onClick={() => setIsMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
        </div>
      )} */}
    </nav>
  );
};

