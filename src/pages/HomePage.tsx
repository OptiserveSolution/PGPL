import { ArrowRight } from 'lucide-react';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { Hero } from '../components/Hero';
import { ProfessionalPositions } from '../components/ProfessionalPositions';
import { ScrollReveal } from '../components/ScrollReveal';
import {
  COMPANY_IDENTITY,
  INVESTMENT_AREAS,
  NEWS_ITEMS,
  PROPOSED_FUND,
  type EnquiryType,
} from '../data/company';
import type { PageRoute } from '../utils/router';

interface HomePageProps {
  onNavigate: (route: PageRoute) => void;
  onInvestorEnquiry: (enquiryType?: EnquiryType, defaultSubject?: string) => void;
}

export function HomePage({ onNavigate, onInvestorEnquiry }: HomePageProps) {
  const latestNews = NEWS_ITEMS.slice(0, 2);

  const linkTo = (route: PageRoute) => (event: React.MouseEvent) => {
    event.preventDefault();
    onNavigate(route);
  };

  return (
    <>
      <Hero onNavigate={onNavigate} onInvestorEnquiry={onInvestorEnquiry} />

      {/* Corporate Introduction & Mandate Snapshot */}
      <section aria-labelledby="home-about-heading" className="bg-canvas-secondary border-b border-line-subtle overflow-x-clip">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 py-14 sm:py-18 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <ScrollReveal variant="fade-left" className="lg:col-span-5">
              <p className="text-[13px] font-semibold text-brand-green tracking-[0.02em] mb-3">
                About Prosperity Growth Partners
              </p>
              <h2
                id="home-about-heading"
                className="font-editorial text-[clamp(1.75rem,2.5vw,2.35rem)] leading-[1.24] text-ink-primary text-balance"
              >
                Institutional Private Equity &amp; Venture Capital Under {COMPANY_IDENTITY.parentName}
              </h2>
              <p className="mt-5 text-[15px] leading-[1.74] text-ink-secondary">
                Structured to anchor Prosperity Holdings Ltd.’s private equity and venture capital
                mandate, Prosperity Growth Partners Ltd. combines experienced fund-management
                leadership with disciplined governance and SEBON-aligned compliance preparation.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-6">
                <a
                  href="/about"
                  onClick={linkTo('/about')}
                  className="inline-flex items-center gap-2 text-[14px] font-semibold text-brand-green hover:text-brand-green-dark transition-colors"
                >
                  Company Profile &amp; Affiliation
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
                <a
                  href="/governance"
                  onClick={linkTo('/governance')}
                  className="inline-flex items-center gap-2 text-[14px] font-semibold text-ink-primary hover:text-brand-green transition-colors"
                >
                  Corporate Governance
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </ScrollReveal>

            <ScrollReveal variant="fade-right" delay={100} className="lg:col-span-7 border-t lg:border-t-0 lg:border-l border-line-subtle pt-8 lg:pt-0 lg:pl-12">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2 pb-5">
                <h3 className="text-[14px] font-semibold text-ink-primary">
                  Mandate Scope &amp; Platform Readiness
                </h3>
                <a
                  href="/investment-strategy"
                  onClick={linkTo('/investment-strategy')}
                  className="text-[13px] font-semibold text-brand-green hover:text-brand-green-dark transition-colors whitespace-nowrap"
                >
                  Full Strategy →
                </a>
              </div>

              <ScrollReveal variant="rule-x" delay={120} className="h-px w-full bg-line-subtle" />

              <div>
                {INVESTMENT_AREAS.map((area, index) => (
                  <div key={area.title}>
                    <ScrollReveal
                      delay={120 + index * 110}
                      className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-baseline"
                    >
                      <div className="sm:col-span-5 flex items-baseline gap-3">
                        <span className="font-editorial text-[16px] text-brand-green tabular-nums">
                          {area.index}.
                        </span>
                        <span className="text-[15.5px] font-semibold text-ink-primary">
                          {area.title}
                        </span>
                      </div>
                      <p className="sm:col-span-7 text-[13.5px] leading-[1.65] text-ink-secondary">
                        {area.description}
                      </p>
                    </ScrollReveal>
                    {index < INVESTMENT_AREAS.length - 1 && (
                      <ScrollReveal
                        variant="rule-x"
                        delay={180 + index * 110}
                        className="h-px w-full bg-line-subtle"
                      />
                    )}
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Proposed Flagship Fund Highlight Band */}
      <section aria-labelledby="home-fund-heading" className="bg-forest-deep text-white overflow-x-clip">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 py-14 sm:py-18 lg:py-22">
          <ScrollReveal variant="fade-up" className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end pb-10">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3 mb-4">
                <ScrollReveal variant="rule-x" className="h-[2px] w-7 bg-brand-red shrink-0" />
                <p className="text-[13px] font-semibold text-[#C6D6CE] tracking-[0.02em]">
                  Proposed Investment Vehicle · Pre-Licensing Stage
                </p>
              </div>
              <h2
                id="home-fund-heading"
                className="font-editorial text-[clamp(1.75rem,2.8vw,2.5rem)] leading-[1.22] text-white text-balance"
              >
                {PROPOSED_FUND.heading}
              </h2>
            </div>

            <div className="lg:col-span-5 flex lg:justify-end">
              <a
                href="/funds"
                onClick={linkTo('/funds')}
                className="card-lift inline-flex items-center gap-2 px-5 py-3 text-[13.5px] font-semibold text-forest-deep bg-white hover:bg-canvas-secondary rounded-[2px] whitespace-nowrap"
              >
                View Fund &amp; Regulatory Status
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </ScrollReveal>

          <ScrollReveal variant="rule-x" delay={120} className="h-px w-full bg-white/20" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            <ScrollReveal variant="scale-up" delay={100} className="py-7 sm:pr-6">
              <p className="text-[12.5px] text-[#B8CBC1]">Targeted Fund Size</p>
              <p className="mt-2 font-editorial text-[28px] text-white tabular-nums">
                <AnimatedCounter target={2} prefix="NPR " suffix=" Arba" durationMs={1150} />
              </p>
              <p className="mt-1 text-[12.5px] text-[#C6D6CE]">Equivalent to NPR 2 Billion</p>
            </ScrollReveal>
            <ScrollReveal variant="scale-up" delay={180} className="py-7 border-t sm:border-t-0 sm:border-l border-white/15 sm:pl-6 lg:px-6">
              <p className="text-[12.5px] text-[#B8CBC1]">Investment Focus</p>
              <p className="mt-2 text-[17px] font-semibold text-white">
                Private Equity &amp; Venture Capital
              </p>
              <p className="mt-1 text-[12.5px] text-[#C6D6CE]">Intended enterprise mandate</p>
            </ScrollReveal>
            <ScrollReveal variant="scale-up" delay={260} className="py-7 border-t lg:border-t-0 lg:border-l border-white/15 sm:pr-6 lg:px-6">
              <p className="text-[12.5px] text-[#B8CBC1]">Regulatory Status</p>
              <p className="mt-2 text-[17px] font-semibold text-white">
                SEBON Application Submitted
              </p>
              <p className="mt-1 text-[12.5px] text-[#C6D6CE]">Securities Board of Nepal</p>
            </ScrollReveal>
            <ScrollReveal variant="scale-up" delay={340} className="py-7 border-t lg:border-t-0 sm:border-l border-white/15 sm:pl-6">
              <p className="text-[12.5px] text-[#B8CBC1]">Published Stage</p>
              <p className="mt-2 text-[17px] font-semibold text-white">
                Awaiting Letter of Intent
              </p>
              <p className="mt-1 text-[12.5px] text-[#C6D6CE]">Proposed fund; not yet launched</p>
            </ScrollReveal>
          </div>

          <ScrollReveal variant="rule-x" delay={240} className="h-px w-full bg-white/20" />

          <ScrollReveal variant="fade" delay={280}>
            <p className="mt-6 text-[13px] leading-[1.68] text-[#C6D6CE] max-w-[92ch]">
              Prosperity Growth Fund I is a proposed fund only. Prosperity Growth Partners Ltd. has
              not yet received a SEBON Fund Manager licence, does not currently manage NPR 2 billion,
              and makes no offer of securities or guarantee of returns.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Professional Positions — Corporate Leadership Hierarchy */}
      <ProfessionalPositions variant="homepage" onNavigate={onNavigate} />

      {/* News & Investor Relations Gateway */}
      <section aria-labelledby="home-gateway-heading" className="bg-canvas-secondary overflow-x-clip">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 py-14 sm:py-18 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Latest Verified Announcements */}
            <ScrollReveal className="lg:col-span-7">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2 pb-5 border-b border-line-subtle">
                <h2
                  id="home-gateway-heading"
                  className="font-editorial text-[24px] text-ink-primary"
                >
                  Latest Announcements &amp; Insights
                </h2>
                <a
                  href="/news-insights"
                  onClick={linkTo('/news-insights')}
                  className="text-[13.5px] font-semibold text-brand-green hover:text-brand-green-dark transition-colors whitespace-nowrap"
                >
                  All News &amp; Insights →
                </a>
              </div>

              <div className="divide-y divide-line-subtle">
                {latestNews.map((item) => (
                  <article key={item.id} className="py-6">
                    <p className="text-[12px] font-medium text-ink-secondary">
                      {item.category} · {item.dateLabel}
                    </p>
                    <h3 className="mt-1.5 text-[18px] font-semibold text-ink-primary leading-[1.35]">
                      <a
                        href="/news-insights"
                        onClick={linkTo('/news-insights')}
                        className="hover:text-brand-green transition-colors"
                      >
                        {item.title}
                      </a>
                    </h3>
                    <p className="mt-2 text-[14.5px] leading-[1.7] text-ink-secondary">
                      {item.excerpt}
                    </p>
                  </article>
                ))}
              </div>
            </ScrollReveal>

            {/* Investor Relations & Careers Quick Access */}
            <ScrollReveal variant="scale-up" delay={140} className="card-lift lg:col-span-5 bg-white border border-line-subtle p-7 sm:p-8">
              <p className="text-[13px] font-semibold text-brand-green mb-2">
                Investor Relations &amp; Enquiries
              </p>
              <h3 className="font-editorial text-[22px] text-ink-primary leading-[1.3]">
                Confidential Access for Eligible Investors
              </h3>
              <p className="mt-3 text-[14.5px] leading-[1.7] text-ink-secondary">
                Detailed company financials and institutional briefings are available selectively to
                qualified investors subject to confidentiality and company approval.
              </p>

              <div className="mt-6 flex flex-col gap-3">
                <button
                  type="button"
                  onClick={() =>
                    onInvestorEnquiry(
                      'Request Investor Deck',
                      'Request for Institutional Investor Deck — Prosperity Growth Partners Ltd.'
                    )
                  }
                  className="w-full py-3 px-5 text-[14px] font-semibold text-white bg-brand-green hover:bg-brand-green-dark transition-colors rounded-[2px] cursor-pointer"
                >
                  Request Investor Deck
                </button>
                <a
                  href="/investor-relations"
                  onClick={linkTo('/investor-relations')}
                  className="w-full py-3 px-5 text-center text-[14px] font-semibold text-forest-deep bg-white border border-forest-deep hover:bg-forest-deep hover:text-white transition-colors rounded-[2px]"
                >
                  Explore Investor Relations
                </a>
              </div>

              <div className="mt-6 pt-5 border-t border-line-subtle flex flex-wrap items-center justify-between gap-2 text-[13.5px]">
                <span className="text-ink-secondary">Interested in joining our team?</span>
                <a
                  href="/careers"
                  onClick={linkTo('/careers')}
                  className="font-semibold text-brand-green hover:text-brand-green-dark transition-colors whitespace-nowrap"
                >
                  Careers →
                </a>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  );
}
