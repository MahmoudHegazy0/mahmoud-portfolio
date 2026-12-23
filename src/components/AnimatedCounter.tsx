import { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';

interface AnimatedCounterProps {
  target: string;
}

export default function AnimatedCounter({ target }: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });

  const match = target.match(/^(\d+)(.*)$/);
  const numericTarget = match ? parseInt(match[1], 10) : null;
  const suffix = match ? match[2] : '';

  const [count, setCount] = useState(numericTarget !== null ? 0 : null);

  useEffect(() => {
    if (!inView || numericTarget === null) return;
    const duration = numericTarget > 100 ? 1100 : 700;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const base = numericTarget > 100 ? 1990 : 0;
      const current = Math.round(base + (numericTarget - base) * eased);
      setCount(progress === 1 ? numericTarget : current);
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, numericTarget]);

  if (numericTarget === null) {
    return <span ref={ref}>{target}</span>;
  }

  return (
    <span ref={ref} dir="ltr">
      {count ?? 0}
      {suffix}
    </span>
  );
}
