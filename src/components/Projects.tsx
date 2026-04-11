import { EncryptedTitle } from './EncryptedTitle';
import { PROJECTS } from '../data/constants';
import { useSectionAnimation } from '../hooks/useSectionAnimation';

export const Projects = () => {
  const sectionRef = useSectionAnimation();

  return (
    <section ref={sectionRef} id="projects" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <EncryptedTitle text="Selected Works" className="text-3xl md:text-4xl font-mono text-cyan-neon mb-12 uppercase tracking-widest" />
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS.map((project) => (
            <div key={project.id} className="bg-[#111] border border-gray-800 group hover:border-cyan-neon transition-colors overflow-hidden">
              <div className="h-48 bg-[#1a1a1a] flex items-center justify-center border-b border-gray-800 font-mono text-gray-600 group-hover:bg-cyan-neon/5 group-hover:text-cyan-neon transition-colors">
                [ PREVIEW {project.id} ]
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-neon transition-colors">{project.title}</h3>
                <p className="text-xs font-mono text-cyan-neon mb-4">{project.tech}</p>
                <p className="text-gray-400 text-sm mb-6 leading-relaxed">{project.desc}</p>
                <a href="#" className="inline-block px-4 py-2 border border-gray-700 text-xs font-mono text-gray-400 hover:border-cyan-neon hover:text-cyan-neon uppercase tracking-wider transition-colors">
                  View Source
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

