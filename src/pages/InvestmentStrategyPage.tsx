import { ArrowRight } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { INVESTMENT_AREAS, type EnquiryType } from '../data/company';
import type { PageRoute } from '../utils/router';

interface InvestmentStrategyPageProps {
  onNavigate: (route: PageRoute) => void;
  onInvestorEnquiry: (enquiryType?: EnquiryType, defaultSubject?: string) => void;
}

export function InvestmentStrategyPage({
  onNavigate,
  onInvestorEnquiry,
}: InvestmentStrategyPageProps) {
  return (
    <>
      <PageHeader
        kicker="Investment Strategy"
        title="Private Equity, Venture Capital & Institutional Growth Approach"
        description="Prosperity Growth Partners Ltd. is designed to channel disciplined, patient equity capital into scalable Nepalese enterprises while elevating corporate governance and capital-markets readiness."
        breadcrumbLabel="Investment Strategy"
        onNavigate={onNavigate}
      />

      <section aria-labelledby="strategy-pillars-heading" className="bg-white border-b border-line-subtle">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 py-14 sm:py-18 lg:py-24">
          <h2 id="strategy-pillars-heading" className="sr-only">
            Investment Pillars and Intended Criteria
          </h2>

          <div className="divide-y divide-line-subtle border-t border-b border-line-subtle">
            {INVESTMENT_AREAS.map((area) => (
              <article
                key={area.title}
                className="py-10 lg:py-12 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12"
              >
                <div className="lg:col-span-5">
                  <span className="font-editorial text-[22px] text-brand-green tabular-nums">
                    {area.index}.
                  </span>
                  <h3 className="mt-2 font-editorial text-[24px] text-ink-primary">
                    {area.title}
                  </h3>
                  <p className="mt-2 text-[12.5px] font-semibold text-ink-secondary">
                    {area.statusNote}
                  </p>
                </div>

                <div className="lg:col-span-7">
                  <p className="text-[15.5px] leading-[1.76] text-ink-secondary max-w-[62ch]">
                    {area.description}
                  </p>

                  <div className="mt-6 pt-5 border-t border-line-subtle">
                    <p className="text-[12.5px] font-semibold text-ink-primary mb-3">
                      Intended Focus Attributes
                    </p>
                    <ul className="space-y-2 text-[14px] text-ink-secondary">
                      {area.criteria.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span
                            className="mt-2 h-1.5 w-1.5 bg-brand-green shrink-0"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 p-6 sm:p-7 bg-canvas-secondary border border-line-subtle">
            <p className="text-[13px] font-semibold text-ink-primary mb-1.5">
              Distinction Between Current Activities &amp; Intended Mandates
            </p>
            <p className="text-[14px] leading-[1.72] text-ink-secondary max-w-[84ch]">
              Current operational focus is centered on corporate governance readiness, group
              strategic alignment under Prosperity Holdings Ltd., and regulatory engagement with the
              Securities Board of Nepal (SEBON). Regulated private equity and venture capital
              fund-management activities described above represent intended mandates subject to
              receipt of the SEBON Letter of Intent and Fund Manager licence.
            </p>
          </div>

          <div className="mt-10 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
            <a
              href="/funds"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/funds');
              }}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] text-[14px] font-semibold text-white bg-brand-green hover:bg-brand-green-dark transition-colors rounded-[2px]"
            >
              Explore Proposed Growth Fund I
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() =>
                onInvestorEnquiry(
                  'Strategic Business & Partnership',
                  'Enterprise & Strategic Partnership Enquiry — Prosperity Growth Partners Ltd.'
                )
              }
              className="inline-flex items-center justify-center px-6 py-3.5 min-h-[48px] text-[14px] font-semibold text-forest-deep bg-white border border-forest-deep hover:bg-forest-deep hover:text-white transition-colors rounded-[2px] cursor-pointer"
            >
              Enterprise &amp; Partner Enquiries
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
