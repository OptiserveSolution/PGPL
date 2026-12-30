import { ArrowRight } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { ProposedFund } from '../components/ProposedFund';
import { PROPOSED_FUND, type EnquiryType } from '../data/company';
import type { PageRoute } from '../utils/router';

interface FundsPageProps {
  onNavigate: (route: PageRoute) => void;
  onInvestorEnquiry: (enquiryType?: EnquiryType, defaultSubject?: string) => void;
}

export function FundsPage({ onNavigate, onInvestorEnquiry }: FundsPageProps) {
  return (
    <>
      <PageHeader
        kicker="Our Funds"
        title="Proposed Fund Architecture & Regulatory Status"
        description="Transparent overview of Prosperity Growth Partners Ltd.’s proposed private equity and venture capital vehicle and its current pre-licensing standing with the Securities Board of Nepal (SEBON)."
        breadcrumbLabel="Our Funds"
        onNavigate={onNavigate}
      />

      <ProposedFund />

      {/* Regulatory Progression Roadmap */}
      <section aria-labelledby="roadmap-heading" className="bg-white border-b border-line-subtle">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 py-14 sm:py-18 lg:py-24">
          <div className="max-w-[66ch] pb-10 border-b border-line-subtle">
            <p className="text-[13px] font-semibold text-brand-green tracking-[0.02em] mb-3">
              Regulatory Licensing Progression
            </p>
            <h2
              id="roadmap-heading"
              className="font-editorial text-[clamp(1.75rem,2.5vw,2.35rem)] leading-[1.24] text-ink-primary text-balance"
            >
              SEBON Specialized Investment Fund Licensing Stages
            </h2>
            <p className="mt-4 text-[15px] leading-[1.72] text-ink-secondary">
              Fund launch and capital deployment are strictly contingent on completing each stage of
              the Securities Board of Nepal (SEBON) licensing and registration process.
            </p>
          </div>

          <ol className="divide-y divide-line-subtle border-b border-line-subtle">
            {PROPOSED_FUND.regulatoryRoadmap.map((milestone) => {
              const isCurrent = milestone.status === 'Current Stage';
              const isCompleted = milestone.status === 'Completed';
              return (
                <li
                  key={milestone.step}
                  className="py-7 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-baseline"
                >
                  <div className="md:col-span-2">
                    <span className="font-editorial text-[16px] text-brand-green tabular-nums">
                      {milestone.step}
                    </span>
                  </div>
                  <div className="md:col-span-4">
                    <h3 className="text-[17px] font-semibold text-ink-primary">
                      {milestone.title}
                    </h3>
                    <p
                      className={`mt-1 text-[12.5px] font-semibold ${
                        isCurrent
                          ? 'text-brand-red-accessible'
                          : isCompleted
                          ? 'text-brand-green'
                          : 'text-ink-secondary'
                      }`}
                    >
                      {milestone.status}
                    </p>
                  </div>
                  <p className="md:col-span-6 text-[14.5px] leading-[1.72] text-ink-secondary">
                    {milestone.description}
                  </p>
                </li>
              );
            })}
          </ol>

          <div className="mt-10 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={() =>
                onInvestorEnquiry(
                  'Request Investor Deck',
                  'Proposed Prosperity Growth Fund I — Institutional Overview Request'
                )
              }
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] text-[14px] font-semibold text-white bg-brand-green hover:bg-brand-green-dark transition-colors rounded-[2px] cursor-pointer"
            >
              Request Institutional Overview
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
            <a
              href="/governance"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/governance');
              }}
              className="inline-flex items-center justify-center px-6 py-3.5 min-h-[48px] text-[14px] font-semibold text-forest-deep bg-white border border-forest-deep hover:bg-forest-deep hover:text-white transition-colors rounded-[2px]"
            >
              Review Governance &amp; Compliance
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
