import { EncryptedTitle } from "./EncryptedTitle";

export const Hero = () => {
  return (
    <section className="h-screen relative text-center px-4" id="hero">
      {/* Grid Background Effect */}
      <div
        className="absolute inset-0 opacity-20 pointer-events-none grid-background-container"
        style={{
          zIndex: 0,
          maskImage: "radial-gradient(circle, black 40%, transparent 80%)", // Fades out edges
        }}
      >
        <div className="grid-background-base"></div>
        <div className="grid-background-wave"></div>
      </div>

      <div
        className="relative h-full flex items-center justify-center"
        style={{ zIndex: 10 }}
      >
        <div className="max-w-3xl w-full text-center">
          <EncryptedTitle
            text="Hello there!"
            tag="h1"
            className="text-5xl md:text-7xl lg:text-8xl font-mono text-cyan-neon mb-6 tracking-tight drop-shadow-[0_0_15px_rgba(255,0,204,0.35)]"
          />
          <p className="text-gray-400 font-mono text-lg md:text-xl mb-10 max-w-xl mx-auto">
            I'm Violina. A software developer building cross-platform applications with care
            for performance, structure, and experience.
          </p>
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              const element = document.querySelector("#about");
              if (element) {
                const offset = 70;
                const elementPosition = element.getBoundingClientRect().top;
                const offsetPosition =
                  elementPosition + window.pageYOffset - offset;
                window.scrollTo({
                  top: offsetPosition,
                  behavior: "smooth",
                });
              }
            }}
            className="inline-block px-8 py-3 border border-cyan-neon text-cyan-neon font-mono font-bold uppercase tracking-widest hover:bg-cyan-neon hover:text-black hover:shadow-[0_0_30px_rgba(0,245,255,0.45)] transition-all duration-300 rounded-[20px]"
          >
            Welcome to my space
          </a>
        </div>
      </div>
    </section>
  );
};
