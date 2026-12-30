import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { InvestorRelations } from '../components/InvestorRelations';
import { PageHeader } from '../components/PageHeader';
import { INVESTOR_FAQS, type EnquiryType, type LegalDocumentKey } from '../data/company';
import type { PageRoute } from '../utils/router';

interface InvestorRelationsPageProps {
  onNavigate: (route: PageRoute) => void;
  onSelectAction: (enquiryType: EnquiryType, defaultSubject: string) => void;
  onOpenLegal: (docKey: LegalDocumentKey) => void;
}

export function InvestorRelationsPage({
  onNavigate,
  onSelectAction,
  onOpenLegal,
}: InvestorRelationsPageProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <>
      <PageHeader
        kicker="Investor Relations"
        title="Financial Information, Disclosures & Investor Enquiries"
        description="Institutional communication channel for qualified investors, development finance institutions, family offices, and strategic partners reviewing Prosperity Growth Partners Ltd."
        breadcrumbLabel="Investor Relations"
        onNavigate={onNavigate}
      />

      <InvestorRelations onSelectAction={onSelectAction} />

      {/* Regulatory Disclosures & Investor FAQs */}
      <section aria-labelledby="ir-faq-heading" className="bg-white">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 py-14 sm:py-18 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            <div className="lg:col-span-5">
              <p className="text-[13px] font-semibold text-brand-green tracking-[0.02em] mb-3">
                Disclosures &amp; Guidance
              </p>
              <h2
                id="ir-faq-heading"
                className="font-editorial text-[clamp(1.65rem,2.4vw,2.25rem)] leading-[1.24] text-ink-primary text-balance"
              >
                Frequently Asked Investor Questions
              </h2>
              <p className="mt-4 text-[15px] leading-[1.74] text-ink-secondary">
                Clear, factual answers regarding our current SEBON application stage, proposed fund
                mandate, and confidentiality policies.
              </p>

              <div className="mt-7 p-6 bg-canvas-secondary border border-line-subtle">
                <p className="text-[13px] font-semibold text-ink-primary mb-1.5">
                  Mandatory Pre-Licensing Notice
                </p>
                <p className="text-[13.5px] leading-[1.68] text-ink-secondary">
                  Review our full regulatory disclaimer before requesting confidential materials.
                </p>
                <button
                  type="button"
                  onClick={() => onOpenLegal('disclaimer')}
                  className="mt-4 text-[13.5px] font-semibold text-brand-green hover:text-brand-green-dark transition-colors cursor-pointer"
                >
                  Read Regulatory Disclaimer →
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 border-t border-line-subtle divide-y divide-line-subtle">
              {INVESTOR_FAQS.map((faq, index) => {
                const isOpen = openFaqIndex === index;
                return (
                  <div key={faq.question} className="py-5">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${index}`}
                      onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                      className="w-full min-h-[44px] text-left flex items-start justify-between gap-4 cursor-pointer py-1.5"
                    >
                      <span className="text-[16px] sm:text-[16.5px] font-semibold text-ink-primary leading-[1.4]">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-brand-green shrink-0 mt-0.5 transition-transform duration-150 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {isOpen && (
                      <div
                        id={`faq-panel-${index}`}
                        className="mt-3 pr-2 sm:pr-8 text-[14.5px] leading-[1.74] text-ink-secondary"
                      >
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
