import { Github, Linkedin, Twitter, Mail } from 'lucide-react';
import { EncryptedTitle } from './EncryptedTitle';

const SOCIAL_LINKS = [
  { Icon: Github, href: '#' },
  { Icon: Linkedin, href: '#' },
  { Icon: Twitter, href: '#' },
  { Icon: Mail, href: '#' },
];

export const Contact = () => {
  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-2xl mx-auto text-center">
        <EncryptedTitle text="Initialize Contact" className="text-3xl md:text-4xl font-mono text-[#e60bb6] mb-6 uppercase tracking-widest" />
        <p className="text-gray-400 mb-10 text-lg">Ready to start a project? Send a transmission.</p>
        
        <div className="flex justify-center gap-8">
          {SOCIAL_LINKS.map(({ Icon, href }, i) => (
            <a 
              key={i} 
              href={href} 
              className="w-12 h-12 rounded-full border border-gray-800 flex items-center justify-center text-gray-500 hover:text-[#e60bb6] hover:border-[#e60bb6] hover:bg-[#e60bb6]/10 hover:shadow-[0_0_15px_rgba(230,11,182,0.4)] transition-all duration-300"
              aria-label={`Social link ${i + 1}`}
            >
              <Icon size={20} />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

