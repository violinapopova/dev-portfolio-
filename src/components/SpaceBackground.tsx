import { useEffect, useRef } from 'react';

interface Star {
  x: number;
  y: number;
  radius: number;
  opacity: number;
  speed: number;
}

export const SpaceBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationFrameRef = useRef<number | undefined>(undefined);
  const starsRef = useRef<Star[]>([]);
  const colorPhaseRef = useRef(0);
  const positionPhaseRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resize();
    window.addEventListener('resize', resize);

    // Create stars
    const createStars = () => {
      starsRef.current = [];
      const numStars = Math.floor((canvas.width * canvas.height) / 15000);
      
      for (let i = 0; i < numStars; i++) {
        starsRef.current.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          radius: Math.random() * 1.5 + 0.5,
          opacity: Math.random() * 0.8 + 0.2,
          speed: Math.random() * 0.5 + 0.1,
        });
      }
    };

    createStars();

    const drawStars = () => {
      // Animate color phase
      colorPhaseRef.current += 0.002;
      if (colorPhaseRef.current >= Math.PI * 2) {
        colorPhaseRef.current = 0;
      }

      // Animate position phase (faster movement)
      positionPhaseRef.current += 0.003;
      if (positionPhaseRef.current >= Math.PI * 2) {
        positionPhaseRef.current = 0;
      }

      // Calculate color values that oscillate between two colors
      // Color 1: Pink/Magenta (hue ~310)
      // Color 2: Aquamarine/Cyan (hue ~160)
      const hue1 = 310 + Math.sin(colorPhaseRef.current) * 20; // Pink/Magenta range
      const hue2 = 160 + Math.cos(colorPhaseRef.current) * 20; // Aquamarine/Cyan range
      
      // Interpolate between the two colors
      const blend = (Math.sin(colorPhaseRef.current) + 1) / 2; // 0 to 1
      const currentHue1 = hue1;
      const currentHue2 = hue2;

      // Animate positions - nebulas move in circular/elliptical paths and switch positions
      // Use sine/cosine to create smooth circular motion
      const pos1X = 0.3 + Math.sin(positionPhaseRef.current) * 0.2; // Moves between 0.1 and 0.5
      const pos1Y = 0.2 + Math.cos(positionPhaseRef.current) * 0.15; // Moves between 0.05 and 0.35
      
      const pos2X = 0.7 + Math.cos(positionPhaseRef.current) * 0.2; // Moves between 0.5 and 0.9
      const pos2Y = 0.8 + Math.sin(positionPhaseRef.current) * 0.15; // Moves between 0.65 and 0.95

      // Switch colors between positions based on phase
      // When phase is 0-PI, nebula1 is pinkish, nebula2 is greenish
      // When phase is PI-2PI, they switch
      const switchBlend = (Math.sin(positionPhaseRef.current) + 1) / 2;
      const nebula1Hue = switchBlend < 0.5 ? currentHue1 : currentHue2;
      const nebula2Hue = switchBlend < 0.5 ? currentHue2 : currentHue1;

      ctx.fillStyle = '#000011';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw nebula clouds (gradient circles) with animated colors and positions
      const gradient1 = ctx.createRadialGradient(
        canvas.width * pos1X,
        canvas.height * pos1Y,
        0,
        canvas.width * pos1X,
        canvas.height * pos1Y,
        canvas.width * 0.8
      );
      gradient1.addColorStop(0, `hsla(${nebula1Hue}, 100%, 50%, ${0.15 + blend * 0.05})`);
      gradient1.addColorStop(0.5, `hsla(${(nebula1Hue + nebula2Hue) / 2}, 100%, 50%, ${0.1 + blend * 0.03})`);
      gradient1.addColorStop(1, 'transparent');
      ctx.fillStyle = gradient1;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const gradient2 = ctx.createRadialGradient(
        canvas.width * pos2X,
        canvas.height * pos2Y,
        0,
        canvas.width * pos2X,
        canvas.height * pos2Y,
        canvas.width * 0.6
      );
      gradient2.addColorStop(0, `hsla(${nebula2Hue}, 100%, 50%, ${0.1 + (1 - blend) * 0.05})`);
      gradient2.addColorStop(0.5, `hsla(${(nebula1Hue + nebula2Hue) / 2}, 100%, 50%, ${0.08 + (1 - blend) * 0.03})`);
      gradient2.addColorStop(1, 'transparent');
      ctx.fillStyle = gradient2;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw stars
      starsRef.current.forEach((star) => {
        // Twinkling effect
        star.opacity += Math.sin(Date.now() * star.speed * 0.001) * 0.02;
        star.opacity = Math.max(0.2, Math.min(1, star.opacity));

        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${star.opacity})`;
        ctx.fill();

        // Add glow for larger stars
        if (star.radius > 1) {
          ctx.shadowBlur = 3;
          ctx.shadowColor = 'rgba(255, 255, 255, 0.8)';
          ctx.beginPath();
          ctx.arc(star.x, star.y, star.radius * 0.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.shadowBlur = 0;
        }
      });

      // Draw shooting stars occasionally
      if (Math.random() < 0.001) {
        const x = Math.random() * canvas.width;
        const y = Math.random() * canvas.height;
        const length = 50 + Math.random() * 100;
        const angle = Math.random() * Math.PI * 2;

        const gradient = ctx.createLinearGradient(
          x,
          y,
          x + Math.cos(angle) * length,
          y + Math.sin(angle) * length
        );
        gradient.addColorStop(0, 'rgba(255, 255, 255, 0.8)');
        gradient.addColorStop(1, 'transparent');

        ctx.strokeStyle = gradient;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + Math.cos(angle) * length, y + Math.sin(angle) * length);
        ctx.stroke();
      }
    };

    const animate = () => {
      drawStars();
      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resize);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: -1 }}
    />
  );
};

