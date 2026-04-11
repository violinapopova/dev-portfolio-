import { useEffect, useRef, useState } from 'react';

type Props = {
  target: number;
  suffix?: string;
  className?: string;
};

export function AnimatedCounter({ target, suffix = '+', className = '' }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [value, setValue] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !done) {
          setDone(true);
          const step = Math.ceil(target / 40);
          let current = 0;
          const id = window.setInterval(() => {
            current = Math.min(current + step, target);
            setValue(current);
            if (current >= target) window.clearInterval(id);
          }, 30);
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target, done]);

  return (
    <div ref={ref} className={`counter font-syne font-extrabold text-3xl liquid-gradient ${className}`}>
      {value}
      {suffix}
    </div>
  );
}
