import { EncryptedTitle } from './EncryptedTitle';

export const About = () => {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <EncryptedTitle text="About Me" className="text-3xl md:text-4xl font-mono text-[#e60bb6] mb-12 uppercase tracking-widest" />
        
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Column: Text */}
          <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
            <p>
              I am a creative developer based in Cyberspace. I specialize in building 
              interactive web applications that focus on animation and user experience.
            </p>
            <p>
              With a background in computer science and a passion for design, 
              I bridge the gap between logic and aesthetics.
            </p>
          </div>

          {/* Right Column: HACKER STYLE PROFILE PHOTO */}
          <div className="relative group">
            {/* Decorative border corners */}
            <div className="absolute -top-2 -left-2 w-6 h-6 border-t-2 border-l-2 border-[#e60bb6] transition-all group-hover:w-full group-hover:h-full"></div>
            <div className="absolute -bottom-2 -right-2 w-6 h-6 border-b-2 border-r-2 border-[#e60bb6] transition-all group-hover:w-full group-hover:h-full"></div>
            
            {/* The Image Container */}
            <div className="relative overflow-hidden bg-[#e60bb6] rounded-sm">
              {/* CSS EXPLANATION:
                 - grayscale: Removes color
                 - mix-blend-multiply: Blends with the blue background to create a duotone
                 - hover: Restores original image on mouse over
              */}
              <img 
                src="/api/placeholder/400/400" 
                alt="Profile" 
                className="w-full h-auto object-cover opacity-80 mix-blend-multiply grayscale contrast-125 brightness-90 transition-all duration-500 group-hover:grayscale-0 group-hover:mix-blend-normal group-hover:opacity-100"
              />
              
              {/* Scanline Overlay */}
              <div className="absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(0,0,0,0.5)_50%)] bg-[length:100%_4px] pointer-events-none opacity-50"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

