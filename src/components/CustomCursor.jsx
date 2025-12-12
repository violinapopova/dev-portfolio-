import { useEffect, useRef, useState } from 'react';

export const CustomCursor = () => {
  const cursorRef = useRef(null);
  const sparksRef = useRef([]);
  const [isVisible, setIsVisible] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    // Check if device supports touch
    const touchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    setIsTouchDevice(touchDevice);
    
    if (touchDevice) return;

    const cursor = cursorRef.current;
    if (!cursor) return;

    let animationFrameId;
    let rafId = null;
    let lastX = 0;
    let lastY = 0;

    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;
      setIsVisible(true);

      // Update cursor position smoothly using RAF
      if (!rafId) {
        rafId = requestAnimationFrame(() => {
          if (cursor) {
            cursor.style.left = `${clientX}px`;
            cursor.style.top = `${clientY}px`;
          }
          rafId = null;
        });
      }

      // Calculate movement speed
      const deltaX = clientX - lastX;
      const deltaY = clientY - lastY;
      const speed = Math.sqrt(deltaX * deltaX + deltaY * deltaY);

      // Create sparks when moving fast enough
      if (speed > 3) {
        createSpark(clientX, clientY, deltaX, deltaY, speed);
      }

      lastX = clientX;
      lastY = clientY;
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const createSpark = (x, y, deltaX, deltaY, speed) => {
      // Limit number of sparks
      if (sparksRef.current.length > 25) {
        const oldest = sparksRef.current.shift();
        if (oldest && oldest.element.parentNode) {
          oldest.element.parentNode.removeChild(oldest.element);
        }
      }

      const spark = document.createElement('div');
      spark.className = 'cursor-spark';
      
      // Random size between 3-8px
      const size = Math.random() * 5 + 3;
      spark.style.width = `${size}px`;
      spark.style.height = `${size}px`;
      
      // Position at cursor
      spark.style.left = `${x}px`;
      spark.style.top = `${y}px`;
      
      // Color variation around #e60bb6 (RGB: 230, 11, 182)
      // Use HSL for better color variation
      const hue = Math.random() * 30 + 310; // Pink/magenta range (310-340)
      const saturation = Math.random() * 20 + 80; // 80-100%
      const lightness = Math.random() * 15 + 45; // 45-60%
      spark.style.backgroundColor = `hsl(${hue}, ${saturation}%, ${lightness}%)`;
      spark.style.boxShadow = `0 0 ${size * 3}px hsl(${hue}, ${saturation}%, ${lightness}%), 0 0 ${size * 6}px hsl(${hue}, ${saturation}%, ${lightness}%)`;
      
      // Random velocity based on movement direction
      const angle = Math.atan2(deltaY, deltaX) + (Math.random() - 0.5) * 0.8;
      const velocity = Math.min(speed * 0.12, 20) + Math.random() * 8;
      const vx = Math.cos(angle) * velocity;
      const vy = Math.sin(angle) * velocity;
      
      // Random lifetime (longer for more visible trail)
      const lifetime = 400 + Math.random() * 300;
      
      document.body.appendChild(spark);
      
      const sparkData = {
        element: spark,
        x,
        y,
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
        
        // Apply friction
        spark.vx *= 0.95;
        spark.vy *= 0.95;
        
        // Update element
        spark.element.style.left = `${spark.x}px`;
        spark.element.style.top = `${spark.y}px`;
        
        // Fade out
        const progress = spark.age / spark.lifetime;
        spark.element.style.opacity = 1 - progress;
        spark.element.style.transform = `scale(${1 - progress * 0.5})`;
        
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
      <div
        ref={cursorRef}
        className={`fixed pointer-events-none z-[9999] w-5 h-5 rounded-full border-2 border-[#e60bb6] transition-opacity duration-200 ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          transform: 'translate(-50%, -50%)',
          boxShadow: '0 0 15px rgba(230, 11, 182, 0.8), 0 0 30px rgba(230, 11, 182, 0.4)',
          background: 'radial-gradient(circle, rgba(230, 11, 182, 0.2) 0%, transparent 70%)',
        }}
      />
      <style>{`
        .cursor-spark {
          position: fixed;
          pointer-events: none;
          border-radius: 50%;
          z-index: 9998;
          will-change: transform, opacity;
        }
      `}</style>
    </>
  );
};
