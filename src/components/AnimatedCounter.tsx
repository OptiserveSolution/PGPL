import { useEffect, useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface AnimatedCounterProps {
  target: number;
  prefix?: string;
  suffix?: string;
  durationMs?: number;
  className?: string;
}

/**
 * Smooth institutional numeric roll-up that replays whenever scrolled back into view.
 */
export function AnimatedCounter({
  target,
  prefix = '',
  suffix = '',
  durationMs = 1100,
  className = '',
}: AnimatedCounterProps) {
  const { ref, isVisible } = useScrollReveal<HTMLSpanElement>({
    threshold: 0.25,
    rootMargin: '0px 0px -4% 0px',
  });
  const [value, setValue] = useState<number>(() => {
    if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      return target;
    }
    return 0;
  });

  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      setValue(target);
      return;
    }

    if (!isVisible) {
      setValue(0);
      return;
    }

    let rafId = 0;
    const start = performance.now();
    setValue(0);

    const step = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / durationMs);
      // Cubic ease-out for authoritative settle
      const eased = 1 - Math.pow(1 - t, 3);
      setValue(eased * target);
      if (t < 1) {
        rafId = window.requestAnimationFrame(step);
      } else {
        setValue(target);
      }
    };

    rafId = window.requestAnimationFrame(step);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [isVisible, target, durationMs]);

  const display = Number.isInteger(target) ? Math.round(value) : value.toFixed(1);

  return (
    <span ref={ref} className={`tabular-nums ${className}`.trim()}>
      {prefix}
      {display}
      {suffix}
    </span>
  );
}
