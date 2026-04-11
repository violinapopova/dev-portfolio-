import { SITE } from '../../data/constants';

export function LiquidFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="w-full py-8 px-6 border-t border-white/5">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-mono text-xs text-white/30">
          © {year} {SITE.name}. Crafted with care and React.
        </p>
        <p className="font-mono text-xs text-white/20">{SITE.footerTag}</p>
      </div>
    </footer>
  );
}
