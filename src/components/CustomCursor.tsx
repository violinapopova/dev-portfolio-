import { useEffect, useRef, useState } from 'react';

interface SparkData {
  element: HTMLDivElement;
  x: number;
  y: number;
  vx: number;
  vy: number;
  lifetime: number;
  age: number;
  size: number;
}

export const CustomCursor = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const flameRef = useRef<HTMLDivElement>(null);
  const sparksRef = useRef<SparkData[]>([]);
  const [isVisible, setIsVisible] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const movementAngleRef = useRef(0);
  const speedRef = useRef(0);

  useEffect(() => {
    // Check if device supports touch
    const touchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    setIsTouchDevice(touchDevice);
    
    if (touchDevice) return;

    const cursor = cursorRef.current;
    const flame = flameRef.current;
    if (!cursor || !flame) return;

    let animationFrameId: number;
    let rafId: number | null = null;
    let lastX = 0;
    let lastY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      setIsVisible(true);

      // Update cursor position smoothly using RAF
      if (!rafId) {
        rafId = requestAnimationFrame(() => {
          if (cursor) {
            cursor.style.left = `${clientX}px`;
            cursor.style.top = `${clientY}px`;
          }
          if (flame) {
            flame.style.left = `${clientX}px`;
            flame.style.top = `${clientY}px`;
          }
          rafId = null;
        });
      }

      // Calculate movement speed and angle
      const deltaX = clientX - lastX;
      const deltaY = clientY - lastY;
      const speed = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
      speedRef.current = speed;
      
      if (speed > 0.5) {
        // Calculate angle of movement (in radians)
        const angle = Math.atan2(deltaY, deltaX);
        movementAngleRef.current = angle;
        
        // Keep rocket static (no rotation)
        cursor.style.transform = `translate(-50%, -50%)`;
        
        // Show and animate flame based on speed
        // Rotate flame to face opposite of movement direction
        const flameRotation = (angle * 180 / Math.PI) + 90;
        const flameIntensity = Math.min(speed / 20, 1); // Normalize speed to 0-1
        flame.style.opacity = String(flameIntensity);
        flame.style.transform = `translate(-50%, -50%) rotate(${flameRotation}deg) scale(${0.5 + flameIntensity * 0.5})`;
      } else {
        // Hide flame when not moving
        flame.style.opacity = '0';
      }

      // Create trail particles when moving
      if (speed > 0.5) {
        // Create multiple particles for denser trail
        const particleCount = Math.min(Math.floor(speed / 2), 5);
        for (let i = 0; i < particleCount; i++) {
          createSpark(clientX, clientY, deltaX, deltaY, speed);
        }
      }

      lastX = clientX;
      lastY = clientY;
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
      if (flame) {
        flame.style.opacity = '0';
      }
    };

    const createSpark = (x: number, y: number, deltaX: number, deltaY: number, speed: number) => {
      // Limit number of particles for performance
      if (sparksRef.current.length > 50) {
        const oldest = sparksRef.current.shift();
        if (oldest && oldest.element.parentNode) {
          oldest.element.parentNode.removeChild(oldest.element);
        }
      }

      const spark = document.createElement('div');
      spark.className = 'cursor-spark';
      
      // Smaller particles for trail effect (1-3px)
      const size = Math.random() * 2 + 1;
      spark.style.width = `${size}px`;
      spark.style.height = `${size}px`;
      
      // Position behind the rocket (opposite to movement direction)
      const movementAngle = Math.atan2(deltaY, deltaX);
      const offsetDistance = 12 + Math.random() * 4; // 12-16px behind rocket
      const offsetX = Math.cos(movementAngle + Math.PI) * offsetDistance;
      const offsetY = Math.sin(movementAngle + Math.PI) * offsetDistance;
      
      spark.style.left = `${x + offsetX}px`;
      spark.style.top = `${y + offsetY}px`;
      
      // Yellow-orange color variation
      const hue = Math.random() * 25 + 20; // Yellow-orange range (20-45)
      const saturation = Math.random() * 15 + 85; // 85-100%
      const lightness = Math.random() * 10 + 50; // 50-60%
      spark.style.backgroundColor = `hsl(${hue}, ${saturation}%, ${lightness}%)`;
      spark.style.boxShadow = `0 0 ${size * 4}px hsl(${hue}, ${saturation}%, ${lightness}%), 0 0 ${size * 8}px hsl(${hue}, ${saturation}%, ${lightness}%)`;
      spark.style.borderRadius = '50%';
      
      // Velocity opposite to movement direction (trail effect)
      const trailAngle = movementAngle + Math.PI + (Math.random() - 0.5) * 0.3; // Small spread
      const velocity = Math.min(speed * 0.08, 15) + Math.random() * 3;
      const vx = Math.cos(trailAngle) * velocity;
      const vy = Math.sin(trailAngle) * velocity;
      
      // Longer lifetime for smoother trail
      const lifetime = 600 + Math.random() * 400;
      
      document.body.appendChild(spark);
      
      const sparkData: SparkData = {
        element: spark,
        x: x + offsetX,
        y: y + offsetY,
        vx,
        vy,
        lifetime,
        age: 0,
        size,
      };
      
      sparksRef.current.push(sparkData);
    };

    const animateSparks = () => {
      sparksRef.current = sparksRef.current.filter((spark) => {
        spark.age += 16; // ~60fps
        
        // Update position
        spark.x += spark.vx;
        spark.y += spark.vy;
        
        // Apply stronger friction for trail effect
        spark.vx *= 0.92;
        spark.vy *= 0.92;
        
        // Update element
        spark.element.style.left = `${spark.x}px`;
        spark.element.style.top = `${spark.y}px`;
        
        // Smooth fade out with slight size reduction
        const progress = spark.age / spark.lifetime;
        const easeOut = 1 - Math.pow(1 - progress, 3); // Ease out cubic
        spark.element.style.opacity = String(1 - easeOut);
        spark.element.style.transform = `scale(${1 - easeOut * 0.3})`;
        
        // Remove if expired
        if (spark.age >= spark.lifetime) {
          if (spark.element.parentNode) {
            spark.element.parentNode.removeChild(spark.element);
          }
          return false;
        }
        
        return true;
      });
      
      animationFrameId = requestAnimationFrame(animateSparks);
    };

    // Start animation loop
    animateSparks();

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', () => setIsVisible(true));

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', () => setIsVisible(true));
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
      if (rafId) {
        cancelAnimationFrame(rafId);
      }
      // Clean up sparks
      sparksRef.current.forEach((spark) => {
        if (spark.element.parentNode) {
          spark.element.parentNode.removeChild(spark.element);
        }
      });
      sparksRef.current = [];
    };
  }, []);

  // Don't render on touch devices
  if (isTouchDevice) return null;

  return (
    <>
      {/* Rocket Cursor */}
      <div
        ref={cursorRef}
        className={`fixed pointer-events-none z-[9999] transition-opacity duration-200 ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          transform: 'translate(-50%, -50%)',
        }}
      >
        <img 
          src="/images/rocket.png" 
          alt="rocket cursor" 
          className="w-6 h-6 object-contain"
          style={{
            filter: 'drop-shadow(0 0 15px rgba(0, 245, 255, 0.75)) drop-shadow(0 0 30px rgba(255, 0, 204, 0.35))',
          }}
        />
      </div>

      {/* Flame Effect */}
      <div
        ref={flameRef}
        className="fixed pointer-events-none z-[9998] transition-opacity duration-100"
        style={{
          transform: 'translate(-50%, -50%)',
          opacity: 0,
        }}
      >
        <div className="relative" style={{ transform: 'translateY(12px)' }}>
          {/* Main flame */}
          <div 
            className="absolute left-1/2 top-0 -translate-x-1/2"
            style={{
              width: '8px',
              height: '16px',
              background: 'linear-gradient(to bottom, rgba(255, 100, 0, 0.9), rgba(255, 200, 0, 0.7), transparent)',
              borderRadius: '50% 50% 50% 50% / 60% 60% 40% 40%',
              filter: 'blur(2px)',
              animation: 'flameFlicker 0.1s ease-in-out infinite alternate',
            }}
          />
          {/* Outer flame glow */}
          <div 
            className="absolute left-1/2 top-0 -translate-x-1/2"
            style={{
              width: '12px',
              height: '20px',
              background: 'radial-gradient(ellipse at center, rgba(255, 150, 0, 0.6), transparent 70%)',
              borderRadius: '50%',
              filter: 'blur(3px)',
              animation: 'flameFlicker 0.15s ease-in-out infinite alternate',
            }}
          />
          {/* Small flame particles */}
          <div 
            className="absolute left-1/2 top-2 -translate-x-1/2"
            style={{
              width: '4px',
              height: '6px',
              background: 'rgba(255, 200, 0, 0.8)',
              borderRadius: '50%',
              filter: 'blur(1px)',
              animation: 'flameParticle 0.2s ease-out infinite',
            }}
          />
        </div>
      </div>

      <style>{`
        .cursor-spark {
          position: fixed;
          pointer-events: none;
          border-radius: 50%;
          z-index: 9998;
          will-change: transform, opacity;
        }

        @keyframes flameFlicker {
          0% {
            transform: translateX(-50%) scaleY(1) scaleX(1);
            opacity: 0.8;
          }
          100% {
            transform: translateX(-50%) scaleY(1.2) scaleX(0.9);
            opacity: 1;
          }
        }

        @keyframes flameParticle {
          0% {
            transform: translateX(-50%) translateY(0) scale(1);
            opacity: 1;
          }
          100% {
            transform: translateX(-50%) translateY(-8px) scale(0.5);
            opacity: 0;
          }
        }
      `}</style>
    </>
  );
};

