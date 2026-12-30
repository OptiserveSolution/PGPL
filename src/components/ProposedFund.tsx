import { PROPOSED_FUND } from '../data/company';
import { ScrollReveal } from './ScrollReveal';

export function ProposedFund() {
  const [targetArba, targetBillion, ...statusMetrics] = PROPOSED_FUND.metrics;

  return (
    <section
      id="proposed-fund"
      aria-labelledby="proposed-fund-heading"
      className="bg-forest-deep text-white overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 py-14 sm:py-18 lg:py-28">
        {/* Top Editorial Header */}
        <ScrollReveal className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 pb-10 sm:pb-12">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 mb-4">
              <ScrollReveal variant="rule-x" className="h-[2px] w-7 bg-brand-red shrink-0" />
              <p className="text-[13px] font-semibold text-[#C6D6CE] tracking-[0.03em]">
                Proposed Investment Vehicle · Pre-Licensing Stage
              </p>
            </div>

            <h2
              id="proposed-fund-heading"
              className="font-editorial text-[clamp(1.85rem,3vw,2.75rem)] leading-[1.2] text-white text-balance"
            >
              {PROPOSED_FUND.heading}
            </h2>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-end">
            <p className="text-[15.5px] leading-[1.75] text-[#D7E3DC] tracking-[0.01em]">
              {PROPOSED_FUND.subtitle}
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal variant="rule-x" delay={100} className="h-px w-full bg-white/20" />

        {/* Primary Targeted Size Row */}
        <div className="grid grid-cols-1 md:grid-cols-2">
          <ScrollReveal variant="scale-up" delay={120} className="py-10 md:pr-10 md:border-r md:border-white/15">
            <p className="text-[13px] font-medium text-[#B8CBC1] tracking-[0.02em]">
              {targetArba.label}
            </p>
            <p className="mt-3 font-editorial text-[clamp(1.95rem,4vw,3.4rem)] leading-[1.1] text-white tabular-nums">
              {targetArba.value}
            </p>
            {targetArba.note && (
              <p className="mt-3 text-[13.5px] leading-[1.6] text-[#C6D6CE] max-w-[44ch]">
                {targetArba.note}
              </p>
            )}
          </ScrollReveal>

          <ScrollReveal variant="scale-up" delay={220} className="py-10 md:pl-10 border-t md:border-t-0 border-white/15">
            <p className="text-[13px] font-medium text-[#B8CBC1] tracking-[0.02em]">
              {targetBillion.label}
            </p>
            <p className="mt-3 font-editorial text-[clamp(1.95rem,4vw,3.4rem)] leading-[1.1] text-white tabular-nums">
              {targetBillion.value}
            </p>
            {targetBillion.note && (
              <p className="mt-3 text-[13.5px] leading-[1.6] text-[#C6D6CE] max-w-[44ch]">
                {targetBillion.note}
              </p>
            )}
          </ScrollReveal>
        </div>

        <ScrollReveal variant="rule-x" delay={200} className="h-px w-full bg-white/20" />

        {/* Mandate & Regulatory Application Stage Row */}
        <div className="grid grid-cols-1 md:grid-cols-3">
          {statusMetrics.map((metric, idx) => (
            <ScrollReveal
              key={metric.label}
              variant="fade-up"
              delay={120 + idx * 100}
              className={`py-8 ${
                idx > 0
                  ? 'border-t md:border-t-0 md:border-l border-white/15 md:pl-8'
                  : ''
              } ${idx < statusMetrics.length - 1 ? 'md:pr-8' : ''}`}
            >
              <p className="text-[12.5px] font-medium text-[#B8CBC1] tracking-[0.02em]">
                {metric.label}
              </p>
              <p className="mt-2.5 text-[19px] font-semibold text-white leading-[1.35]">
                {metric.value}
              </p>
              {metric.note && (
                <p className="mt-2 text-[13px] leading-[1.6] text-[#C6D6CE]">
                  {metric.note}
                </p>
              )}
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal variant="rule-x" delay={260} className="h-px w-full bg-white/20" />

        {/* Explicit Regulatory & Nomenclature Disclosures */}
        <ScrollReveal variant="fade-up" delay={180} className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10">
          <div className="lg:col-span-8 p-6 bg-forest-surface border border-white/15">
            <p className="text-[13.5px] leading-[1.72] text-[#E6EFEA]">
              {PROPOSED_FUND.regulatoryDisclosure}
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col justify-center">
            <p className="text-[12.5px] leading-[1.68] text-[#B8CBC1]">
              {PROPOSED_FUND.nameVerificationNote}
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
