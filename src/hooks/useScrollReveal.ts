import { useEffect, useRef, useState } from 'react';

interface UseScrollRevealOptions {
  /** Fraction of element visibility required to trigger reveal. */
  threshold?: number;
  /** Viewport inset before triggering so elements enter naturally. */
  rootMargin?: string;
}

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Repeatable IntersectionObserver hook for institutional editorial reveals.
 * Reveals elements smoothly whenever they enter the viewport (from either
 * scroll direction) and resets them once fully outside the viewport with a
 * safety buffer to prevent transform-induced boundary flickering.
 * Falls back immediately to visible state when IntersectionObserver is
 * unavailable or when the user prefers reduced motion.
 */
const EXIT_BUFFER_MARGIN = '48px 0px 48px 0px';

export function useScrollReveal<T extends HTMLElement = HTMLDivElement>({
  threshold = 0.08,
  rootMargin = '0px 0px -6% 0px',
}: UseScrollRevealOptions = {}) {
  const ref = useRef<T | null>(null);
  const [reducedMotion, setReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    return prefersReducedMotion();
  });
  const [isVisible, setIsVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    return prefersReducedMotion() || typeof IntersectionObserver === 'undefined';
  });

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = (event: MediaQueryListEvent) => {
      setReducedMotion(event.matches);
      if (event.matches) {
        setIsVisible(true);
      }
    };

    setReducedMotion(mediaQuery.matches);
    mediaQuery.addEventListener('change', handleChange);

    return () => {
      mediaQuery.removeEventListener('change', handleChange);
    };
  }, []);

  useEffect(() => {
    if (reducedMotion || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }

    const node = ref.current;
    if (!node) return;

    const clampedThreshold = Math.min(1, Math.max(0, threshold));
    const thresholds = clampedThreshold > 0 ? [0, clampedThreshold] : [0];

    // Triggers reveal as soon as the element enters the viewport cleanly.
    // Includes a height-based safeguard so very tall sections on compact
    // mobile/tablet viewports still reveal even if ratio stays below threshold.
    const revealObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const rootHeight = entry.rootBounds?.height ?? window.innerHeight;
          const coversEnoughViewport =
            entry.intersectionRect.height >= rootHeight * 0.15;
          if (entry.intersectionRatio >= clampedThreshold || coversEnoughViewport) {
            setIsVisible(true);
          }
        }
      },
      { threshold: thresholds, rootMargin }
    );

    // Resets only after the element is fully outside the viewport + buffer,
    // ensuring hidden CSS transforms cannot pull it back into view and flicker.
    const resetObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) {
            setIsVisible(false);
          }
        }
      },
      { threshold: 0, rootMargin: EXIT_BUFFER_MARGIN }
    );

    revealObserver.observe(node);
    resetObserver.observe(node);

    return () => {
      revealObserver.disconnect();
      resetObserver.disconnect();
    };
  }, [reducedMotion, threshold, rootMargin]);

  return { ref, isVisible };
}
