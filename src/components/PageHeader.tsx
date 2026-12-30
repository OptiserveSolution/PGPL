import type { CSSProperties } from 'react';
import { ChevronRight } from 'lucide-react';
import type { PageRoute } from '../utils/router';

interface PageHeaderProps {
  kicker: string;
  title: string;
  description: string;
  breadcrumbLabel: string;
  onNavigate: (route: PageRoute) => void;
}

const delay = (ms: number): CSSProperties => ({ '--hero-delay': `${ms}ms` }) as CSSProperties;

export function PageHeader({
  kicker,
  title,
  description,
  breadcrumbLabel,
  onNavigate,
}: PageHeaderProps) {
  return (
    <section className="bg-canvas-secondary border-b border-line-subtle overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10 py-12 sm:py-16 lg:py-20">
        <nav aria-label="Breadcrumb" style={delay(0)} className="animate-hero-enter mb-6">
          <ol className="flex items-center gap-2 text-[13px] text-ink-secondary">
            <li>
              <a
                href="/"
                onClick={(event) => {
                  event.preventDefault();
                  onNavigate('/');
                }}
                className="hover:text-brand-green transition-colors"
              >
                Home
              </a>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="w-3.5 h-3.5 text-ink-secondary/60" />
            </li>
            <li aria-current="page" className="font-medium text-ink-primary">
              {breadcrumbLabel}
            </li>
          </ol>
        </nav>

        <div style={delay(60)} className="animate-hero-enter flex items-center gap-3 mb-4">
          <span className="h-[2px] w-7 bg-brand-red shrink-0" aria-hidden="true" />
          <p className="text-[13px] font-semibold text-brand-green tracking-[0.02em]">
            {kicker}
          </p>
        </div>

        <h1
          style={delay(120)}
          className="animate-hero-enter font-editorial text-[clamp(2rem,3.4vw,3rem)] leading-[1.2] tracking-[-0.015em] text-ink-primary text-balance max-w-[26ch]"
        >
          {title}
        </h1>

        <p
          style={delay(190)}
          className="animate-hero-enter mt-5 text-[16px] leading-[1.74] text-ink-secondary max-w-[66ch]"
        >
          {description}
        </p>
      </div>
    </section>
  );
}
