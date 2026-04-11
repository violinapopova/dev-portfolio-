import { useEffect, useState } from 'react';

export function useScrollSpy(sectionIds: string[], offset = 200) {
  const [active, setActive] = useState(sectionIds[0] ?? 'hero');

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      let current = sectionIds[0] ?? 'hero';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop - offset <= scrollTop) {
          current = id;
        }
      }
      setActive(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [sectionIds, offset]);

  return active;
}
