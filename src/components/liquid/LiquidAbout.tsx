import { Reveal } from '../Reveal';
import { SITE } from '../../data/constants';
import { AnimatedCounter } from './AnimatedCounter';

export function LiquidAbout() {
  const { counters } = SITE;

  return (
    <section id="about" className="relative w-full py-24 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <Reveal variant="reveal-left" className="flex justify-center">
          <div className="orb float-slow flex items-center justify-center overflow-hidden p-4">
            <img
              src="/images/header-image.png"
              alt={SITE.name}
              className="h-[82%] w-[82%] object-contain object-center select-none"
              draggable={false}
            />
          </div>
        </Reveal>

        <div>
          <Reveal>
            <p className="font-mono text-cyan-neon/80 text-sm tracking-widest uppercase mb-3">About Me</p>
          </Reveal>
          <Reveal delay={50}>
            <h2 className="font-syne font-extrabold text-4xl sm:text-5xl mb-6">
              <span className="liquid-gradient">Building the Future</span>
              <br />
              <span className="text-white">of Cross-Platform</span>
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <p className="text-white/50 leading-relaxed mb-8">{SITE.aboutBio}</p>
          </Reveal>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { label: 'Years in Tech', value: counters.yearsRn },
              { label: 'Projects Shipped', value: counters.appsShipped },
              { label: 'Conferences', value: counters.conferences },
              { label: 'Countries', value: counters.countries },
            ].map((item, i) => (
              <Reveal key={item.label} delay={i * 80}>
                <div className="glass-card rounded-2xl p-4 text-center">
                  <AnimatedCounter target={item.value} />
                  <div className="text-white/40 text-xs font-mono mt-1">{item.label}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
