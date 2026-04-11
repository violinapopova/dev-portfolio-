import { Reveal } from '../Reveal';
import { CONFERENCE_TOPICS, EXPERTISE_ITEMS } from '../../data/constants';

export function LiquidExpertise() {
  return (
    <section id="expertise" className="relative w-full py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <Reveal>
            <p className="font-mono text-cyan-neon/80 text-sm tracking-widest uppercase mb-3">
              Skills &amp; Expertise
            </p>
          </Reveal>
          <Reveal delay={60}>
            <h2 className="font-syne font-extrabold text-4xl sm:text-5xl">
              <span className="text-white">Built with </span>
              <span className="liquid-gradient">Liquid Precision</span>
            </h2>
          </Reveal>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 mb-12">
          {EXPERTISE_ITEMS.map((skill, i) => (
            <Reveal key={skill.name} variant="reveal-scale" delay={i * 40}>
              <div className="skill-pill rounded-2xl p-5 text-center cursor-default">
                <div className="text-3xl mb-2" aria-hidden>
                  {skill.emoji}
                </div>
                <div className="font-syne font-bold text-sm text-white">{skill.name}</div>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="text-center">
          <Reveal>
            <p className="font-mono text-white/40 text-sm mb-4">Conference Topics</p>
          </Reveal>
          <div className="flex flex-wrap justify-center gap-3">
            {CONFERENCE_TOPICS.map((topic, i) => (
              <Reveal key={topic} variant="reveal-scale" delay={i * 60}>
                <span
                  className={`glass-card rounded-full px-5 py-2 font-mono text-xs ${
                    i % 2 === 0 ? 'text-cyan-neon/80' : 'text-magenta-hot/80'
                  }`}
                >
                  {topic}
                </span>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
