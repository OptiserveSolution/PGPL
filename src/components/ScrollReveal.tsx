import type { CSSProperties, ReactNode } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';

export type ScrollRevealVariant =
  | 'fade-up'
  | 'fade'
  | 'fade-left'
  | 'fade-right'
  | 'scale-up'
  | 'clip'
  | 'rule'
  | 'rule-x'
  | 'rule-x-right'
  | 'rule-center'
  | 'rule-y';

type ScrollRevealElement = 'div' | 'section' | 'article' | 'span' | 'figure' | 'li';

interface ScrollRevealProps {
  children?: ReactNode;
  variant?: ScrollRevealVariant;
  /** Stagger delay in milliseconds. */
  delay?: number;
  className?: string;
  style?: CSSProperties;
  as?: ScrollRevealElement;
  threshold?: number;
  rootMargin?: string;
}

/**
 * Crisp, GPU-composited scroll reveal wrapper supporting directional lifts,
 * image curtain unmasks, scale-ups, and architectural hairline line-draws.
 */
export function ScrollReveal({
  children,
  variant = 'fade-up',
  delay = 0,
  className = '',
  style,
  as: Tag = 'div',
  threshold,
  rootMargin,
}: ScrollRevealProps) {
  const { ref, isVisible } = useScrollReveal<HTMLElement>({
    threshold,
    rootMargin,
  });

  const mergedStyle: CSSProperties = {
    ...style,
    ...(delay > 0 ? ({ '--reveal-delay': `${delay}ms` } as CSSProperties) : {}),
  };

  return (
    <Tag
      ref={ref as never}
      data-variant={variant}
      style={mergedStyle}
      className={`reveal ${isVisible ? 'is-visible' : ''} ${className}`.trim()}
    >
      {children}
    </Tag>
  );
}
