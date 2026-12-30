import { ArrowRight } from 'lucide-react';
import { INVESTOR_ACTIONS, type EnquiryType } from '../data/company';
import { ScrollReveal } from './ScrollReveal';

interface InvestorRelationsProps {
  onSelectAction: (enquiryType: EnquiryType, defaultSubject: string) => void;
}

export function InvestorRelations({ onSelectAction }: InvestorRelationsProps) {
  return (
    <section
      id="investor-relations"
      aria-labelledby="investor-relations-heading"
      className="bg-canvas-secondary border-b border-line-subtle overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 py-14 sm:py-18 lg:py-28">
        {/* Header & Eligibility Notice */}
        <ScrollReveal className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 pb-10 sm:pb-12">
          <div className="lg:col-span-6">
            <p className="text-[13px] font-semibold text-brand-green tracking-[0.02em] mb-3">
              Investor Relations
            </p>
            <h2
              id="investor-relations-heading"
              className="font-editorial text-[clamp(1.75rem,2.6vw,2.4rem)] leading-[1.24] text-ink-primary text-balance"
            >
              Dedicated Access for Institutional &amp; Qualified Investors
            </h2>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-end">
            <p className="text-[15px] leading-[1.74] text-ink-secondary">
              Detailed financial information, shareholding structures, and internal projections are
              not published publicly. Such materials are shared selectively with eligible
              institutional investors, qualified investors, and prospective strategic partners
              subject to confidentiality undertakings and company approval.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal variant="rule-x" delay={100} className="h-px w-full bg-line-subtle" />

        {/* Four Structured Investor Actions */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {INVESTOR_ACTIONS.map((action, index) => (
            <ScrollReveal
              key={action.title}
              variant="scale-up"
              delay={index * 100}
              className="card-lift bg-white border border-line-subtle p-7 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <h3 className="text-[19px] font-semibold text-ink-primary mb-3">
                  {action.title}
                </h3>
                <p className="text-[14.5px] leading-[1.72] text-ink-secondary">
                  {action.description}
                </p>
              </div>

              <div className="mt-7 pt-5 border-t border-line-subtle">
                <button
                  type="button"
                  onClick={() => onSelectAction(action.enquiryType, action.defaultSubject)}
                  className="inline-flex items-center gap-2 min-h-[44px] py-1 text-left text-[14px] font-semibold text-brand-green hover:text-brand-green-dark transition-colors cursor-pointer"
                >
                  <span>{action.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal variant="fade" delay={240}>
          <p className="mt-8 text-[13px] leading-[1.68] text-ink-secondary">
            Confidentiality &amp; Eligibility: Submitting a request does not guarantee access to
            private documentation or constitute an offer to invest. All enquiries are reviewed in
            accordance with applicable regulatory requirements in Nepal.
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
