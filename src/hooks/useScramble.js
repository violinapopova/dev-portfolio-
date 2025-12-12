import { useState, useEffect, useEffectEvent, useRef } from 'react';

/**
 * CUSTOM HOOK: useScramble
 * Handles the Matrix-style decode animation logic.
 * Uses direct DOM manipulation via refs for 60fps performance without React re-renders.
 * Uses useEffectEvent for stable event handlers that access latest props/state.
 */
export const useScramble = (text, speed = 40) => {
  const elementRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const hasAnimated = useRef(false); // Ensure it runs only once

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          setIsVisible(true);
          hasAnimated.current = true;
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Use useEffectEvent to create a stable handler that always has access to latest text and speed
  const animateText = useEffectEvent(() => {
    if (!elementRef.current) return;

    const element = elementRef.current;
    const chars = [...text];
    
    // 1. Setup Wrapper Spans
    // We create the DOM structure manually here to prepare for animation
    element.innerHTML = ''; 
    const spans = chars.map((char, index) => {
      const span = document.createElement('span');
      span.style.display = 'inline-block';
      span.style.transition = 'color 0.2s';
      span.dataset.char = char; // Store original
      
      if (char === ' ') {
        span.innerHTML = '&nbsp;';
        span.style.width = '0.3em';
      } else {
        span.textContent = Math.floor(Math.random() * 10).toString();
      }
      
      element.appendChild(span);
      return span;
    });

    // 2. Animation Loop
    spans.forEach((span, index) => {
      if (span.dataset.char === ' ') return;

      let frame = 0;
      // Stagger start: letters further right start resolving later
      const maxFrames = 10 + (index * 3); 
      
      const interval = setInterval(() => {
        frame++;

        // While animating, show random numbers
        if (frame < maxFrames) {
          span.textContent = Math.floor(Math.random() * 10).toString();
          // Optional: Random opacity flicker
          span.style.opacity = Math.random() > 0.5 ? '1' : '0.7';
        } 
        // Resolve to actual character
        else {
          span.textContent = span.dataset.char;
          span.style.opacity = '1';
          span.style.color = '#fff'; // Flash white
          span.style.textShadow = '0 0 10px #fff';
          
          clearInterval(interval);
          
          // Revert to accent color (Pinkish)
          setTimeout(() => {
            span.style.color = ''; // Inherit parent color (pinkish)
            span.style.textShadow = '';
          }, 250);
        }
      }, speed);
    });
  });

  useEffect(() => {
    if (!isVisible) return;
    animateText();
    // animateText is stable from useEffectEvent, so it doesn't need to be in dependencies
    // We include text and speed to restart animation when they change
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isVisible, text, speed]);

  return elementRef;
};

