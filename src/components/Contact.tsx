import { Github, Linkedin, LucideIcon } from "lucide-react";
import { EncryptedTitle } from "./EncryptedTitle";
import { useSectionAnimation } from "../hooks/useSectionAnimation";

interface SocialLink {
  Icon: LucideIcon | React.ComponentType<{ size?: number; className?: string }>;
  href: string;
}

// X Logo Component (uses SVG from public folder)
const XLogo = ({ size = 20, className = "" }: { size?: number; className?: string }) => (
  <img 
    src="/images/x-logo.svg" 
    alt="X" 
    width={size} 
    height={size}
    className={className}
  />
);

const SOCIAL_LINKS: SocialLink[] = [
  { Icon: Github, href: "https://github.com/violinapopova" },
  { Icon: Linkedin, href: "https://www.linkedin.com/in/violipopova/" },
  { Icon: XLogo, href: "https://x.com/PopovaViolina" },
];

export const Contact = () => {
  const sectionRef = useSectionAnimation();

  return (
    <section ref={sectionRef} id="contact" className="py-24 px-6">
      <div className="max-w-2xl mx-auto text-center">
        <EncryptedTitle
          text="Initialize Contact"
          className="text-3xl md:text-4xl font-mono text-cyan-neon mb-6 uppercase tracking-widest"
        />
        <p className="text-gray-400 mb-10 text-lg">
          If you’d like to connect, exchange ideas, or follow my work, you can
          find me here.
        </p>

        <div className="flex justify-center gap-8">
          {SOCIAL_LINKS.map(({ Icon, href }, i) => {
            const isXLogo = Icon === XLogo;
            return (
              <a
                key={i}
                href={href}
                className={`w-12 h-12 rounded-full border border-gray-800 flex items-center justify-center text-gray-500 hover:text-cyan-neon hover:border-cyan-neon hover:bg-cyan-neon/10 hover:shadow-[0_0_15px_rgba(0,245,255,0.35)] transition-all duration-300 ${isXLogo ? '[&>img]:brightness-0 [&>img]:invert [&>img]:opacity-60 [&:hover>img]:brightness-0 [&:hover>img]:invert [&:hover>img]:opacity-100 [&:hover>img]:brightness-[1.2]' : ''}`}
                aria-label={`Social link ${i + 1}`}
              >
                <Icon size={20} />
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
};
