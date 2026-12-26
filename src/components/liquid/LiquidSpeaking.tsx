import { useEffect, useRef, useState } from 'react';
import { Reveal } from '../Reveal';
import { GALLERY_IMAGES, SPEAKING_TIMELINE, type GalleryImage } from '../../data/constants';

/* Aspect + col-span only (no absolute-only sizing): grid cells keep real height so images paint */
const gallerySizeClasses: Record<GalleryImage['size'], string> = {
  small: 'col-span-1 aspect-square',
  medium: 'col-span-1 aspect-[3/4]',
  large: 'col-span-2 aspect-[5/3] sm:aspect-[2/1]',
};

export function LiquidSpeaking() {
  const sectionRef = useRef<HTMLElement>(null);
  const [confetti, setConfetti] = useState<{ id: number; left: string; top: string; bg: string; delay: string; dur: string }[]>([]);
  const fired = useRef(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !fired.current) {
          fired.current = true;
          const colors = ['#00f5ff', '#ff00cc', '#ffffff'];
          const pieces = Array.from({ length: 40 }, (_, i) => ({
            id: i,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 40}%`,
            bg: colors[Math.floor(Math.random() * colors.length)]!,
            delay: `${Math.random() * 1.5}s`,
            dur: `${1.5 + Math.random() * 1.5}s`,
          }));
          setConfetti(pieces);
          window.setTimeout(() => setConfetti([]), 4000);
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="speaking" className="relative w-full py-24 px-6">
      <div
        className="fixed inset-0 pointer-events-none z-40"
        aria-hidden="true"
      >
        {confetti.map((c) => (
          <div
            key={c.id}
            className="confetti-piece"
            style={{
              left: c.left,
              top: c.top,
              background: c.bg,
              animationDelay: c.delay,
              animationDuration: c.dur,
            }}
          />
        ))}
      </div>

      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <Reveal>
            <p className="font-mono text-cyan-neon/80 text-sm tracking-widest uppercase mb-3">
              Conference Circuit
            </p>
          </Reveal>
          <Reveal delay={60}>
            <h2 className="font-syne font-extrabold text-4xl sm:text-5xl">
              <span className="text-white">Stages I&apos;ve </span>
              <span className="liquid-gradient">Owned</span>
            </h2>
          </Reveal>
        </div>

        <Reveal>
          <div className="flex justify-center mb-12 lg:mb-16">
            <div className="orb flex items-center justify-center relative" style={{ width: 260, height: 260 }}>
              <div
                className="text-7xl"
                style={{ animation: 'spin-slow 20s linear infinite' }}
                aria-hidden
              >
                🌍
              </div>
              <div
                className="absolute w-3 h-3 rounded-full bg-cyan-neon glow-cyan pulse-glow"
                style={{ top: '30%', left: '20%' }}
                title="London"
              />
              <div
                className="absolute w-3 h-3 rounded-full bg-magenta-hot glow-magenta pulse-glow"
                style={{ top: '25%', right: '25%' }}
                title="Berlin"
              />
              <div
                className="absolute w-3 h-3 rounded-full bg-cyan-neon glow-cyan pulse-glow"
                style={{ top: '40%', right: '15%' }}
                title="Krakow"
              />
              <div
                className="absolute w-3 h-3 rounded-full bg-magenta-hot glow-magenta pulse-glow"
                style={{ bottom: '30%', left: '30%' }}
                title="Skopje"
              />
              <div
                className="absolute w-3 h-3 rounded-full bg-cyan-neon glow-cyan pulse-glow"
                style={{ bottom: '25%', right: '35%' }}
                title="Paris"
              />
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-10 xl:gap-14 items-start max-w-7xl mx-auto">
          {/* Timeline — left on desktop */}
          <div className="relative pl-12 lg:max-w-none max-w-2xl mx-auto lg:mx-0 w-full" id="speaking-timeline">
            <div className="timeline-line" />
            {SPEAKING_TIMELINE.map((c, i) => (
              <Reveal key={`${c.year}-${c.name}-${i}`} delay={i * 80}>
                <div className="relative mb-10 pl-8 last:mb-0">
                  <div className="timeline-dot" style={{ top: 4 }} />
                  <div className="glass-card rounded-2xl p-5">
                    <div className="flex items-center gap-2 mb-2 flex-wrap">
                      <span className="text-lg">{c.emoji}</span>
                      <span className="font-mono text-xs text-cyan-neon/60">{c.year}</span>
                      <span className="font-mono text-xs text-white/30">•</span>
                      <span className="font-mono text-xs text-white/40">{c.city}</span>
                    </div>
                    <h4 className="font-syne font-bold text-white mb-1">{c.name}</h4>
                    <p className="font-mono text-sm text-white/40">&ldquo;{c.talk}&rdquo;</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Conference photos — right on desktop */}
          <div className="w-full lg:sticky lg:top-28">
            <Reveal>
              <p className="font-mono text-cyan-neon/80 text-sm tracking-widest uppercase mb-4 text-center lg:text-left">
                On stage &amp; in the crowd
              </p>
            </Reveal>
            <Reveal delay={60}>
              <div
                className="grid grid-cols-2 grid-flow-dense gap-2 sm:gap-3"
                aria-label="Conference photo gallery"
              >
                {GALLERY_IMAGES.map((img, index) => (
                  <div
                    key={`${img.src}-${index}`}
                    className={`relative overflow-hidden rounded-xl border border-white/10 bg-white/[0.03] group ${gallerySizeClasses[img.size]}`}
                  >
                    <img
                      src={img.src}
                      alt={img.alt}
                      className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                        img.src.includes('next-app-devcon') ? 'object-top' : ''
                      }`}
                      loading={index < 8 ? 'eager' : 'lazy'}
                      decoding="async"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.style.display = 'none';
                        target.parentElement?.querySelector('[data-fallback]')?.classList.remove('hidden');
                      }}
                    />
                    <div className="pointer-events-none absolute inset-0 z-[1] flex items-end bg-gradient-to-t from-black/85 via-transparent to-transparent p-2 opacity-0 transition-opacity duration-300 group-hover:opacity-100 sm:p-3">
                      <span className="line-clamp-3 text-[10px] font-mono leading-tight text-white/95 sm:text-xs">
                        {img.event}
                      </span>
                    </div>
                    <div
                      data-fallback
                      className="absolute inset-0 z-[2] hidden flex items-center justify-center bg-white/5 p-2 text-center text-[10px] font-mono text-white/35 sm:text-xs"
                    >
                      {img.event}
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
