import { useState, useEffect, useEffectEvent, useRef } from 'react';

/**
 * CUSTOM HOOK: useScramble
 * Handles the Matrix-style decode animation logic.
 * Uses direct DOM manipulation via refs for 60fps performance without React re-renders.
 * Uses useEffectEvent for stable event handlers that access latest props/state.
 */
export const useScramble = (text: string, speed: number = 40): React.RefObject<HTMLElement | null> => {
  const elementRef = useRef<HTMLElement | null>(null);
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
    
    // Group characters into words to prevent breaking within words
    // Treat punctuation and apostrophes as part of words
    const words: string[] = [];
    let currentWord = '';
    
    chars.forEach((char, index) => {
      if (char === ' ') {
        if (currentWord) {
          words.push(currentWord);
          currentWord = '';
        }
        words.push(' '); // Space as separate word
      } else {
        currentWord += char;
      }
    });
    if (currentWord) {
      words.push(currentWord);
    }
    
    const spans: HTMLSpanElement[] = [];
    let charIndex = 0;
    
    words.forEach((word) => {
      if (word === ' ') {
        // Space span
        const spaceSpan = document.createElement('span');
        spaceSpan.innerHTML = '&nbsp;';
        spaceSpan.style.width = '0.3em';
        spaceSpan.style.display = 'inline-block';
        element.appendChild(spaceSpan);
      } else {
        // Word container to keep characters together
        const wordSpan = document.createElement('span');
        wordSpan.style.display = 'inline-block';
        wordSpan.style.whiteSpace = 'nowrap'; // Prevent breaking within word
        element.appendChild(wordSpan);
        
        // Create character spans within the word
        [...word].forEach((char) => {
          const span = document.createElement('span');
          span.style.display = 'inline-block';
          span.style.transition = 'color 0.2s';
          span.dataset.char = char;
          span.textContent = Math.floor(Math.random() * 10).toString();
          wordSpan.appendChild(span);
          spans.push(span);
        });
      }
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
          span.textContent = span.dataset.char || '';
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

