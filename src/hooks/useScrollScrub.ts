import { useEffect, useRef } from 'react';

interface UseScrollScrubOptions {
  /** CSS custom property written to the element (0 to 1). */
  cssVar?: string;
  /** Optional custom callback receiving smoothed progress (0 to 1) directly on DOM. */
  onProgress?: (progress: number, element: HTMLElement) => void;
  /** Smoothing factor (0–1). Lower = silkier inertia, 1 = instant. */
  smoothing?: number;
  /** Only run on desktop fine-pointer devices when true. */
  desktopOnly?: boolean;
  /** Scroll range mode: 'hero' maps 0..elementHeight; 'viewport' maps enter..exit. */
  mode?: 'hero' | 'viewport';
}

/**
 * Continuous scroll-scrubbed animation hook with damped rAF lerp.
 * Writes directly to CSS custom properties / DOM styles with ZERO React re-renders.
 */
export function useScrollScrub<T extends HTMLElement = HTMLDivElement>({
  cssVar = '--scroll-p',
  onProgress,
  smoothing = 0.14,
  desktopOnly = true,
  mode = 'viewport',
}: UseScrollScrubOptions = {}) {
  const ref = useRef<T | null>(null);
  const callbackRef = useRef(onProgress);
  callbackRef.current = onProgress;

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    if (desktopOnly && !window.matchMedia?.('(min-width: 1024px)').matches) return;

    const el = ref.current;
    if (!el) return;

    let rafId = 0;
    let current = 0;
    let target = 0;

    const computeTarget = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      if (mode === 'hero') {
        const height = Math.max(rect.height, 1);
        return Math.min(1, Math.max(0, -rect.top / height));
      }
      // viewport mode: 0 when top hits bottom of viewport, 1 when bottom leaves top
      const total = vh + rect.height;
      return Math.min(1, Math.max(0, (vh - rect.top) / Math.max(total, 1)));
    };

    const tick = () => {
      rafId = 0;
      target = computeTarget();
      current += (target - current) * smoothing;

      if (Math.abs(target - current) < 0.001) {
        current = target;
      }

      el.style.setProperty(cssVar, current.toFixed(4));
      callbackRef.current?.(current, el);

      if (Math.abs(target - current) >= 0.001) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const schedule = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    // Set initial value immediately
    target = computeTarget();
    current = target;
    el.style.setProperty(cssVar, current.toFixed(4));
    callbackRef.current?.(current, el);

    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      el.style.removeProperty(cssVar);
    };
  }, [cssVar, smoothing, desktopOnly, mode]);

  return ref;
}
