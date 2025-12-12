import { EncryptedTitle } from './EncryptedTitle';

export const Hero = () => {
  return (
    <section className="h-screen relative text-center px-4" id="hero">
      {/* Grid Background Effect */}
      <div className="absolute inset-0 opacity-20 pointer-events-none grid-background-container" 
           style={{
             zIndex: 0,
             maskImage: 'radial-gradient(circle, black 40%, transparent 80%)' // Fades out edges
           }}>
        <div className="grid-background-base"></div>
        <div className="grid-background-wave"></div>
      </div>

      <div className="relative h-full flex items-center justify-center" style={{ zIndex: 10 }}>
        <div className="max-w-3xl w-full text-center">
          <EncryptedTitle 
            text="Coming Soon" 
            tag="h1" 
            className="text-5xl md:text-7xl lg:text-8xl font-mono text-[#e60bb6] mb-6 tracking-tight drop-shadow-[0_0_15px_rgba(230,11,182,0.4)]"
          />
          {/* <p className="text-gray-400 font-mono text-lg md:text-xl mb-10 max-w-xl mx-auto">
            Building digital experiences with clean code and modern architecture.
          </p>
          <a 
            href="#projects"
            className="inline-block px-8 py-3 border border-[#e60bb6] text-[#e60bb6] font-mono font-bold uppercase tracking-widest hover:bg-[#e60bb6] hover:text-black hover:shadow-[0_0_30px_rgba(230,11,182,0.6)] transition-all duration-300"
          >
            View Work
          </a> */}
        </div>
      </div>
    </section>
  );
};

