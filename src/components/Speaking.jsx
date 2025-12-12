import { Calendar, MapPin, Play, ExternalLink } from 'lucide-react';
import { EncryptedTitle } from './EncryptedTitle';
import { TALKS } from '../data/constants';

export const Speaking = () => {
  return (
    <section id="speaking" className="py-24 px-6 bg-[#0a0a0a]">
      <div className="max-w-6xl mx-auto">
        <EncryptedTitle text="Conference Talks" className="text-3xl md:text-4xl font-mono text-[#e60bb6] mb-12 uppercase tracking-widest" />
        
        <div className="grid gap-6">
          {TALKS.map((talk, index) => (
            <div key={index} className="bg-[#111] border-l-2 border-[#e60bb6] p-6 md:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 hover:bg-[#161616] hover:translate-x-2 transition-all duration-300 shadow-lg shadow-black/50">
              <div>
                <h3 className="text-xl font-bold text-white mb-2">{talk.title}</h3>
                <div className="flex flex-wrap gap-4 text-sm font-mono text-gray-500">
                  <span className="flex items-center gap-2">
                    <Calendar size={14} className="text-[#e60bb6]" /> {talk.date}
                  </span>
                  <span className="flex items-center gap-2">
                    <MapPin size={14} className="text-[#e60bb6]" /> {talk.event}
                  </span>
                </div>
              </div>
              
              <a href="#" className="flex items-center gap-2 px-4 py-2 border border-gray-700 text-xs font-mono text-gray-400 hover:border-[#e60bb6] hover:text-[#e60bb6] uppercase tracking-wider transition-colors">
                {talk.type === 'Replay' ? <Play size={14} /> : <ExternalLink size={14} />}
                {talk.type === 'Replay' ? 'Watch Replay' : 'View Slides'}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

