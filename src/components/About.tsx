import { EncryptedTitle } from "./EncryptedTitle";
import { useSectionAnimation } from "../hooks/useSectionAnimation";

export const About = () => {
  const sectionRef = useSectionAnimation();

  return (
    <section ref={sectionRef} id="about" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <EncryptedTitle
          text="About Me"
          className="text-3xl md:text-4xl font-mono text-cyan-neon mb-12 uppercase tracking-widest"
        />

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Column: Text */}
          <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
            <p>
              I am a software developer focused on building cross-platform
              applications. I specialize in creating performant, well-structured
              products that prioritize user experience, scalability, and clean
              architecture.
            </p>
            <p>
              With a long-standing career in tech, I bridge solid technical
              foundations with thoughtful design. I am also a co-founder of
              <a
                href="https://frontendqueens.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-cyan-neon hover:underline inline-block mx-1"
              >
                Frontend Queens
              </a>
              , where I help create space for women to grow through hands-on
              learning, live coding, and shared experience.
            </p>
          </div>

          {/* Right Column: HACKER STYLE PROFILE PHOTO */}
          <div className="relative group">
            {/* Decorative border corners */}
            <div className="absolute -top-2 -left-2 w-6 h-6 border-t-2 border-l-2 border-cyan-neon transition-all group-hover:w-full group-hover:h-full"></div>
            <div className="absolute -bottom-2 -right-2 w-6 h-6 border-b-2 border-r-2 border-cyan-neon transition-all group-hover:w-full group-hover:h-full"></div>

            {/* The Image Container */}
            <div className="relative overflow-hidden bg-cyan-neon rounded-sm">
              {/* CSS EXPLANATION:
                 - grayscale: Removes color
                 - mix-blend-multiply: Blends with the blue background to create a duotone
                 - hover: Restores original image on mouse over
              */}
              <img
                src="/images/ViolinaPopova.jpg"
                alt="Violina Popova"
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
