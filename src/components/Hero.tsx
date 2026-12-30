import type { CSSProperties } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  COMPANY_ASSETS,
  COMPANY_IDENTITY,
  type EnquiryType,
} from '../data/company';
import { useScrollScrub } from '../hooks/useScrollScrub';
import type { PageRoute } from '../utils/router';
import { ResilientImage } from './ResilientImage';

interface HeroProps {
  onNavigate: (route: PageRoute) => void;
  onInvestorEnquiry: (enquiryType?: EnquiryType, defaultSubject?: string) => void;
}

const heroDelay = (ms: number): CSSProperties =>
  ({ '--hero-delay': `${ms}ms` }) as CSSProperties;

export function Hero({ onNavigate, onInvestorEnquiry }: HeroProps) {
  // Continuous scroll-scrubbed depth choreography across hero layers (zero re-renders)
  const heroRef = useScrollScrub<HTMLElement>({
    cssVar: '--hero-p',
    mode: 'hero',
    smoothing: 0.14,
    desktopOnly: true,
  });

  const handleLinkClick = (route: PageRoute) => (event: React.MouseEvent) => {
    event.preventDefault();
    onNavigate(route);
  };

  return (
    <section
      ref={heroRef}
      aria-labelledby="hero-heading"
      className="relative bg-white border-b border-line-subtle overflow-hidden"
    >
      {/* Desktop Seamless Atmospheric Architecture Visual */}
      <div
        className="hidden lg:block absolute inset-y-0 right-0 w-[62%] pointer-events-none select-none overflow-hidden"
        aria-hidden="true"
      >
        <div className="hero-bg-scrub w-full h-full">
          <ResilientImage
            src={COMPANY_ASSETS.heroPhoto}
            alt=""
            fallbackLabel="Kathmandu Institutional Architecture"
            loading="eager"
            fetchPriority="high"
            className="w-full h-full object-cover object-center"
          />
        </div>
        {/* Multi-stop gradient fades melting photo into left white canvas */}
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/82 via-[34%] to-transparent" />
        <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-white/55 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-white/85 via-white/30 to-transparent" />
      </div>

      {/* Main Hero Content */}
      <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 pt-8 sm:pt-12 lg:pt-20 pb-10 sm:pb-14 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
          {/* Left Editorial Column */}
          <div className="hero-copy-scrub lg:col-span-7 flex flex-col justify-center min-w-0">
            <div
              style={heroDelay(0)}
              className="animate-hero-enter inline-flex items-center gap-2.5 self-start max-w-full px-3.5 py-1.5 rounded-full bg-canvas-secondary/95 border border-line-subtle backdrop-blur-xs mb-5 sm:mb-6"
            >
              <span
                className="w-1.5 h-1.5 rounded-full bg-brand-red shrink-0"
                aria-hidden="true"
              />
              <p className="text-[11.5px] sm:text-[12.5px] font-semibold text-ink-secondary tracking-[0.015em]">
                Private Equity &amp; Venture Capital · Kathmandu,&nbsp;Nepal
              </p>
            </div>

            <h1
              id="hero-heading"
              style={heroDelay(70)}
              className="animate-hero-enter font-editorial text-[clamp(1.95rem,3.85vw,3.55rem)] leading-[1.16] tracking-[-0.018em] text-ink-primary text-balance max-w-[16ch]"
            >
              Investing in Growth.{' '}
              <span className="block sm:inline">
                Building{' '}
                <span className="text-brand-green">Lasting Prosperity.</span>
              </span>
            </h1>

            <p
              style={heroDelay(140)}
              className="animate-hero-enter mt-5 text-[15.5px] sm:text-[16.5px] leading-[1.72] text-ink-secondary max-w-[52ch]"
            >
              {COMPANY_IDENTITY.name} is a private equity and venture capital-focused
              company committed to responsible investment, institutional governance, and
              long-term enterprise growth in Nepal.
            </p>

            {/* Primary & Secondary CTAs */}
            <div
              style={heroDelay(210)}
              className="animate-hero-enter mt-7 sm:mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-3.5"
            >
              <a
                href="/investment-strategy"
                onClick={handleLinkClick('/investment-strategy')}
                className="group inline-flex items-center justify-center gap-2.5 px-6 py-3.5 min-h-[48px] text-[14px] font-semibold text-white bg-brand-green hover:bg-brand-green-dark transition-colors duration-150 rounded-[2px] whitespace-nowrap shadow-[0_2px_10px_rgba(8,121,67,0.16)]"
              >
                Explore Investment Strategy
                <ArrowRight
                  className="w-4 h-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>

              <button
                type="button"
                onClick={() =>
                  onInvestorEnquiry(
                    'General Investor Relations',
                    'Investor Enquiry — Prosperity Growth Partners Ltd.'
                  )
                }
                className="inline-flex items-center justify-center px-6 py-3.5 min-h-[48px] text-[14px] font-semibold text-forest-deep bg-white/95 border border-forest-deep hover:bg-forest-deep hover:text-white transition-colors duration-150 rounded-[2px] whitespace-nowrap cursor-pointer"
              >
                Investor Enquiries
              </button>
            </div>

            {/* Verified Institutional Fact Strip */}
            <div
              style={heroDelay(280)}
              className="animate-hero-enter mt-8 sm:mt-9 w-full max-w-[650px] bg-white/88 backdrop-blur-sm border border-line-subtle rounded-[2px] px-4 sm:px-5 py-4 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5 shadow-[0_6px_24px_rgba(18,61,44,0.04)]"
            >
              <div className="min-w-0">
                <p className="text-[11.5px] font-medium text-ink-secondary">
                  Parent Company
                </p>
                <p className="mt-0.5 text-[13.5px] font-semibold text-ink-primary leading-[1.35]">
                  {COMPANY_IDENTITY.parentName}
                </p>
              </div>
              <div className="min-w-0 border-t sm:border-t-0 sm:border-l border-line-subtle pt-3 sm:pt-0 sm:pl-5">
                <p className="text-[11.5px] font-medium text-ink-secondary">
                  Regulatory Filing
                </p>
                <p className="mt-0.5 text-[13.5px] font-semibold text-ink-primary leading-[1.35]">
                  SEBON Application Submitted
                </p>
              </div>
              <div className="min-w-0 border-t sm:border-t-0 sm:border-l border-line-subtle pt-3 sm:pt-0 sm:pl-5">
                <p className="text-[11.5px] font-medium text-ink-secondary">
                  Published Stage
                </p>
                <p className="mt-0.5 text-[13.5px] font-semibold text-ink-primary leading-[1.35]">
                  Awaiting Letter of Intent
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Mobile Photo / Desktop Single Restrained Status Card */}
          <div className="lg:col-span-5 flex flex-col justify-end lg:items-end">
            {/* Mobile & Tablet Blended Visual */}
            <figure className="lg:hidden">
              <div className="relative aspect-[16/10] bg-canvas-secondary border border-line-subtle overflow-hidden rounded-[2px]">
                <ResilientImage
                  src={COMPANY_ASSETS.heroPhoto}
                  alt="Contemporary stone and glass institutional building overlooking the Kathmandu Valley and distant Himalayan foothills in morning sunlight"
                  fallbackLabel="Kathmandu Institutional Architecture"
                  loading="eager"
                  fetchPriority="high"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-white/35 to-transparent pointer-events-none" />
              </div>
              <figcaption className="mt-2 text-[11.5px] text-ink-secondary">
                Illustrative architectural photography reflecting Nepal’s institutional
                capital markets landscape.
              </figcaption>
            </figure>

            {/* Single Restrained Pre-Licensing Fund Highlight Card (Desktop + Mobile) */}
            <div className="hero-card-scrub mt-4 lg:mt-0 w-full sm:max-w-[360px] lg:max-w-[280px]">
              <a
                href="/funds"
                onClick={handleLinkClick('/funds')}
                style={heroDelay(260)}
                className="animate-hero-enter card-lift group block w-full bg-forest-deep/92 hover:bg-forest-deep backdrop-blur-md text-white border border-white/15 rounded-[2px] p-5 shadow-[0_14px_34px_rgba(18,61,44,0.22)]"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="inline-flex items-center gap-2">
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-brand-red shrink-0"
                      aria-hidden="true"
                    />
                    <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#C6D6CE]">
                      Proposed Fund
                    </span>
                  </div>
                  <ArrowUpRight
                    className="w-4 h-4 text-[#C6D6CE] group-hover:text-white transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-2.5 font-editorial text-[24px] leading-[1.15] text-white tabular-nums">
                  NPR 2 Arba
                </p>
                <p className="mt-1.5 text-[12px] leading-[1.5] text-[#D3E0D9]">
                  Targeted size · Pre-licensing stage. Subject to SEBON approval.
                </p>
              </a>
            </div>

            {/* Subtle Desktop Illustrative Photography Caption */}
            <p className="hidden lg:block mt-3 text-[11px] text-ink-secondary bg-white/80 backdrop-blur-xs px-2.5 py-1 rounded-[2px] border border-line-subtle/60">
              Illustrative architectural photography of Nepal’s capital markets landscape.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
