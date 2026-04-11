import { Calendar, MapPin, Play } from "lucide-react";
import { EncryptedTitle } from "./EncryptedTitle";
import { TALKS } from "../data/constants";
import { useSectionAnimation } from '../hooks/useSectionAnimation';

export const Speaking = () => {
  const sectionRef = useSectionAnimation();

  return (
    <section ref={sectionRef} id="speaking" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <EncryptedTitle
          text="Conference Talks & Workshops"
          className="text-3xl md:text-4xl font-mono text-cyan-neon mb-12 uppercase tracking-widest"
        />

        <div className="grid gap-6">
          {TALKS.map((talk, index) => (
            <div
              key={index}
              className="border-l-2 border-cyan-neon p-6 md:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 hover:translate-x-2 transition-all duration-300"
              style={{
                background: 'rgba(100, 100, 100, 0.2)',
                backdropFilter: 'blur(20px) saturate(180%)',
                WebkitBackdropFilter: 'blur(20px) saturate(180%)',
                boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
                borderRadius: '20px',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(120, 120, 120, 0.3)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(100, 100, 100, 0.2)';
              }}
            >
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-xl font-bold text-white">{talk.title}</h3>
                  <span
                    className={`px-2 py-1 text-xs font-mono uppercase tracking-wider ${
                      talk.category === "workshop"
                        ? "bg-cyan-neon/20 text-cyan-neon border border-cyan-neon/30"
                        : "bg-gray-800 text-gray-400 border border-gray-700"
                    }`}
                  >
                    {talk.category === "workshop" ? "Workshop" : "Talk"}
                  </span>
                </div>
                <div className="flex flex-wrap gap-4 text-sm font-mono text-gray-500">
                  <span className="flex items-center gap-2">
                    <Calendar size={14} className="text-cyan-neon" />{" "}
                    {talk.date}
                  </span>
                  <span className="flex items-center gap-2">
                    <MapPin size={14} className="text-cyan-neon" /> {talk.event}
                  </span>
                </div>
              </div>

              {talk.link && (
                <a
                  href={talk.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 border border-gray-700 text-xs font-mono text-gray-400 hover:border-cyan-neon hover:text-cyan-neon uppercase tracking-wider transition-colors rounded-[20px]"
                >
                  <Play size={14} />
                  Watch Replay
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

