import { Reveal } from '../Reveal';
import { COMMUNITY_SESSIONS } from '../../data/constants';

export function LiquidCommunity() {
  return (
    <section id="community" className="relative w-full py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <p className="font-mono text-cyan-neon/80 text-sm tracking-widest uppercase mb-3">Community work</p>
        </Reveal>
        <Reveal delay={50}>
          <h2 className="font-syne font-extrabold text-4xl sm:text-5xl mb-6">
            <span className="text-white">Sessions I </span>
            <span className="liquid-gradient">teach</span>
          </h2>
        </Reveal>
        <Reveal delay={100}>
          <p className="text-white/50 leading-relaxed mb-10 max-w-3xl">
            A few of the sessions I’ve taught with Frontend Queens, the community I co-founded. Missed one live? The recordings are right here.
          </p>
        </Reveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {COMMUNITY_SESSIONS.map((session, i) => (
            <Reveal key={session.youtubeId} delay={i * 40}>
              <a
                href={`https://www.youtube.com/watch?v=${session.youtubeId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card rounded-2xl overflow-hidden block h-full group"
              >
                <img
                  src={`https://i.ytimg.com/vi/${session.youtubeId}/hqdefault.jpg`}
                  alt=""
                  className="aspect-video w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <p className="px-5 py-4 font-mono text-sm text-white/70 group-hover:text-cyan-neon transition">
                  {session.title}
                </p>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
