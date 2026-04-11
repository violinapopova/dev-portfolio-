import { Code2, Mic2, ChevronDown } from 'lucide-react';
import { Reveal } from '../Reveal';
import { SITE } from '../../data/constants';

export function LiquidHero() {
  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section
      id="hero"
      className="relative w-full min-h-screen flex items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="absolute top-20 right-20 w-4 h-4 rounded-full bg-cyan-neon/30 float" />
        <div
          className="absolute top-40 left-20 w-3 h-3 rounded-full bg-magenta-hot/30 float"
          style={{ animationDelay: '1s' }}
        />
        <div
          className="absolute bottom-40 right-40 w-5 h-5 rounded-full bg-cyan-neon/20 float"
          style={{ animationDelay: '2s' }}
        />
        <div
          className="absolute top-60 left-1/3 w-2 h-2 rounded-full bg-magenta-hot/40 float"
          style={{ animationDelay: '0.5s' }}
        />
        <div
          className="absolute bottom-20 left-40 w-3 h-3 rounded-full bg-cyan-neon/25 float"
          style={{ animationDelay: '1.5s' }}
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
          style={{ width: 'min(90vw, 400px)', height: 'min(90vw, 400px)' }}
        >
          <div className="orb orb-hero-drift h-full w-full opacity-30 rounded-full" />
        </div>
      </div>

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto pt-24 pb-16">
        <Reveal>
          <p className="font-mono text-cyan-neon/80 text-sm tracking-widest uppercase mb-4">
            {SITE.roleTagline}
          </p>
        </Reveal>
        <Reveal delay={80}>
          <h1 className="font-syne font-extrabold text-5xl sm:text-7xl lg:text-8xl leading-tight mb-6">
            <span className="text-white">Hi, I&apos;m </span>
            <span className="liquid-gradient">{SITE.name}</span>
          </h1>
        </Reveal>
        <Reveal delay={160}>
          <p className="text-lg sm:text-xl text-white/50 max-w-2xl mx-auto mb-4 font-mono">
            {SITE.heroSubtitle}
          </p>
        </Reveal>
        <Reveal delay={240}>
          <p className="text-white/30 font-mono text-sm mb-10">{SITE.heroLine}</p>
        </Reveal>
        <Reveal delay={320}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => scrollTo('projects')}
              className="btn-liquid glass-strong rounded-2xl px-8 py-4 font-syne font-bold text-cyan-neon glow-cyan inline-flex items-center gap-2"
            >
              <Code2 size={18} aria-hidden />
              Explore My Work
            </button>
            <button
              type="button"
              onClick={() => scrollTo('contact')}
              className="btn-liquid neon-border rounded-2xl px-8 py-4 font-syne font-bold text-magenta-hot inline-flex items-center gap-2"
            >
              <Mic2 size={18} aria-hidden />
              Book Me to Speak
            </button>
          </div>
        </Reveal>

        <div className="mt-16 flex flex-col items-center gap-2 opacity-50">
          <span className="text-xs font-mono text-white/40">Scroll to explore</span>
          <div className="scroll-indicator">
            <ChevronDown size={24} className="text-cyan-neon mx-auto" aria-hidden />
          </div>
        </div>
      </div>
    </section>
  );
}
