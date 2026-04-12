import { useCallback, useState } from 'react';
import { ExternalLink, Github, X } from 'lucide-react';
import { Reveal } from '../Reveal';
import { LIQUID_PROJECTS, type LiquidProject } from '../../data/constants';

function ProjectCard({
  project,
  index,
  onOpen,
  onMove,
  onLeave,
}: {
  project: LiquidProject;
  index: number;
  onOpen: (id: string) => void;
  onMove: (e: React.MouseEvent<HTMLDivElement>) => void;
  onLeave: (e: React.MouseEvent<HTMLDivElement>) => void;
}) {
  const bg =
    project.color === 'cyan'
      ? 'linear-gradient(135deg,rgba(0,245,255,0.12),transparent)'
      : 'linear-gradient(135deg,rgba(255,0,204,0.12),transparent)';

  return (
    <Reveal variant="reveal-scale" delay={index * 60}>
      <div
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && onOpen(project.id)}
        onClick={() => onOpen(project.id)}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        className="glass-card rounded-3xl overflow-hidden cursor-pointer tilt-card group h-full"
      >
        <div className="h-40 flex items-center justify-center text-6xl" style={{ background: bg }}>
          <span className="float-slow">{project.emoji}</span>
        </div>
        <div className="p-6">
          <h3 className="font-syne font-bold text-xl text-white mb-2 group-hover:text-cyan-neon transition">
            {project.title}
          </h3>
          <p className="text-white/40 text-sm font-mono mb-4 line-clamp-2">{project.desc}</p>
          <div className="flex flex-wrap gap-2">
            {project.tech.slice(0, 3).map((t) => (
              <span key={t} className="text-xs font-mono px-2 py-1 rounded-full bg-white/5 text-white/40">
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Reveal>
  );
}

export function LiquidProjects() {
  const [modal, setModal] = useState<LiquidProject | null>(null);

  const onMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(1000px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) scale(1.02)`;
  }, []);

  const onLeave = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.transform = '';
  }, []);

  return (
    <>
      <section id="projects" className="relative w-full py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <Reveal>
              <p className="font-mono text-cyan-neon/80 text-sm tracking-widest uppercase mb-3">
                Featured Work
              </p>
            </Reveal>
            <Reveal delay={60}>
              <h2 className="font-syne font-extrabold text-4xl sm:text-5xl">
                <span className="text-white">Some of My</span>
                <span className="liquid-gradient"> Projects</span>
              </h2>
            </Reveal>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {LIQUID_PROJECTS.map((p, i) => (
              <ProjectCard
                key={p.id}
                project={p}
                index={i}
                onOpen={(id) => setModal(LIQUID_PROJECTS.find((x) => x.id === id) ?? null)}
                onMove={onMove}
                onLeave={onLeave}
              />
            ))}
          </div>
        </div>
      </section>

      <div
        className={`modal-overlay ${modal ? 'open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-hidden={!modal}
        onClick={(e) => e.target === e.currentTarget && setModal(null)}
      >
        <div className="flex items-center justify-center min-h-full p-6">
          {modal && (
            <div className="modal-content glass-strong rounded-3xl max-w-2xl w-full p-8 relative">
              <button
                type="button"
                className="absolute top-4 right-4 text-white/40 hover:text-white transition"
                aria-label="Close modal"
                onClick={() => setModal(null)}
              >
                <X size={24} />
              </button>
              <div className="text-center mb-6">
                <div className="text-6xl mb-4 float-slow inline-block">{modal.emoji}</div>
                <h3 className="font-syne font-extrabold text-3xl liquid-gradient">{modal.title}</h3>
              </div>
              <p className="text-white/50 font-mono text-sm leading-relaxed mb-6">{modal.desc}</p>
              <div className="flex flex-wrap gap-2 mb-6">
                {modal.tech.map((t) => (
                  <span key={t} className="skill-pill rounded-full px-4 py-2 font-mono text-xs text-cyan-neon/80">
                    {t}
                  </span>
                ))}
              </div>
              {(modal.demoUrl || modal.sourceUrl) && (
                <div className="flex flex-wrap gap-3">
                  {modal.demoUrl && (
                    <a
                      href={modal.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-liquid glass-card rounded-xl px-6 py-3 font-mono text-sm text-cyan-neon glow-cyan inline-flex items-center gap-2 transition hover:opacity-90"
                    >
                      <ExternalLink size={14} aria-hidden />
                      Demo
                    </a>
                  )}
                  {modal.sourceUrl && (
                    <a
                      href={modal.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-liquid glass-card rounded-xl px-6 py-3 font-mono text-sm text-cyan-neon glow-cyan inline-flex items-center gap-2 transition hover:opacity-90"
                    >
                      <Github size={14} aria-hidden />
                      Source
                    </a>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
