import { SITE } from '../../data/constants';

export function LiquidFooter() {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer className="w-full py-8 px-6 border-t border-white/5">
      <div className="max-w-6xl mx-auto flex flex-col items-center gap-6">
        <button
          type="button"
          onClick={scrollToTop}
          className="btn-liquid glass-card rounded-full px-6 py-3 font-mono text-xs tracking-widest uppercase text-cyan-neon glow-cyan"
        >
          Back to top
        </button>
        <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-mono text-xs text-white/30">
          © {year} {SITE.name}. Crafted with care and React.
        </p>
        <p className="font-mono text-xs text-white/20">{SITE.footerTag}</p>
        </div>
      </div>
    </footer>
  );
}
