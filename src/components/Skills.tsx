import { EncryptedTitle } from './EncryptedTitle';
import { SKILLS } from '../data/constants';
import { useSectionAnimation } from '../hooks/useSectionAnimation';

export const Skills = () => {
  const sectionRef = useSectionAnimation();

  return (
    <section ref={sectionRef} id="skills" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <EncryptedTitle text="Technical Skills" className="text-3xl md:text-4xl font-mono text-cyan-neon mb-12 uppercase tracking-widest" />
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {SKILLS.map((skill) => {
            const IconComponent = skill.icon;
            return (
              <div key={skill.name} className="bg-[#111] border border-gray-800 p-6 flex flex-col items-center justify-center gap-4 hover:border-cyan-neon hover:-translate-y-1 transition-all group cursor-default">
                <div className="text-gray-500 group-hover:text-cyan-neon transition-colors">
                  <IconComponent size={32} />
                </div>
                <span className="font-mono text-sm text-gray-400">{skill.name}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

