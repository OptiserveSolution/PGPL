import { COMPANY_ASSETS, GOVERNANCE_PRINCIPLES } from '../data/company';
import { ResilientImage } from './ResilientImage';
import { ScrollReveal } from './ScrollReveal';

export function Governance() {
  return (
    <section
      id="governance"
      aria-labelledby="governance-heading"
      className="bg-canvas-secondary border-b border-line-subtle overflow-x-clip"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 py-14 sm:py-18 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Sticky Editorial Framing & Illustrative Landscape */}
          <ScrollReveal variant="fade-left" className="lg:col-span-5 lg:sticky lg:top-28">
            <p className="text-[13px] font-semibold text-brand-green tracking-[0.02em] mb-3">
              Investment Approach &amp; Governance
            </p>

            <h2
              id="governance-heading"
              className="font-editorial text-[clamp(1.75rem,2.6vw,2.35rem)] leading-[1.24] text-ink-primary text-balance"
            >
              Institutional Discipline at Every Stage of Capital Stewardship
            </h2>

            <p className="mt-5 text-[15px] leading-[1.74] text-ink-secondary">
              Sound governance and structured risk management form the foundation of Prosperity
              Growth Partners Ltd.’s intended investment philosophy. Our preparatory processes align
              with group standards under Prosperity Holdings Ltd. and Securities Board of Nepal
              (SEBON) expectations.
            </p>

            <figure className="mt-8">
              <ScrollReveal variant="clip" delay={140} className="aspect-[16/10] bg-white border border-line-subtle overflow-hidden">
                <ResilientImage
                  src={COMPANY_ASSETS.landscapePhoto}
                  alt="Editorial landscape of Nepal’s terraced green hills, run-of-river hydropower infrastructure, and Himalayan valley in morning light"
                  fallbackLabel="Nepal Real Economy Landscape"
                  className="w-full h-full object-cover"
                />
              </ScrollReveal>
              <figcaption className="mt-2.5 text-[12px] text-ink-secondary">
                Illustrative view of Nepal’s productive real-economy and infrastructure landscape.
              </figcaption>
            </figure>

            <div className="mt-7 p-5 bg-white border border-line-subtle">
              <p className="text-[12.5px] font-semibold text-ink-primary mb-1.5">
                Preparatory Governance Basis
              </p>
              <p className="text-[13px] leading-[1.68] text-ink-secondary">
                Investment evaluation, decision-making, and risk frameworks described here represent
                intended institutional principles and preparatory protocols being formalized ahead
                of SEBON Fund Manager licensing, rather than currently licensed operational
                procedures.
              </p>
            </div>
          </ScrollReveal>

          {/* Right Editorial Ledger of Governance Principles */}
          <div className="lg:col-span-7">
            <ScrollReveal variant="rule-x" className="h-px w-full bg-line-subtle" />
            <ol>
              {GOVERNANCE_PRINCIPLES.map((principle, index) => (
                <li key={principle.title}>
                  <ScrollReveal
                    delay={index * 90}
                    className="py-7 sm:py-8 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline"
                  >
                    <div className="sm:col-span-2 flex sm:block items-baseline justify-between">
                      <span className="font-editorial text-[20px] text-brand-green tabular-nums">
                        {principle.index}.
                      </span>
                      <span className="sm:hidden text-[12px] font-medium text-ink-secondary">
                        {principle.stageLabel}
                      </span>
                    </div>

                    <div className="sm:col-span-10">
                      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                        <h3 className="text-[18px] font-semibold text-ink-primary">
                          {principle.title}
                        </h3>
                        <span className="hidden sm:inline text-[12px] font-medium text-ink-secondary">
                          {principle.stageLabel}
                        </span>
                      </div>
                      <p className="text-[14.5px] leading-[1.74] text-ink-secondary max-w-[58ch]">
                        {principle.description}
                      </p>
                    </div>
                  </ScrollReveal>
                  <ScrollReveal
                    variant="rule-x"
                    delay={80 + index * 90}
                    className="h-px w-full bg-line-subtle"
                  />
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
