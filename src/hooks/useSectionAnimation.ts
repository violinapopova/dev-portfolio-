import { useEffect, useRef } from 'react';

/**
 * Hook to animate sections as they come into view
 */
export const useSectionAnimation = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '-70px 0px -100px 0px', // Account for fixed nav and trigger slightly before
      }
    );

    observer.observe(section);

    return () => {
      observer.disconnect();
    };
  }, []);

  return sectionRef;
};



