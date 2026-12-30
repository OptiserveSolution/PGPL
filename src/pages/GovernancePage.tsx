import { Mail, Phone } from 'lucide-react';
import { Governance } from '../components/Governance';
import { PageHeader } from '../components/PageHeader';
import { GROUP_CONTACT } from '../data/company';
import type { PageRoute } from '../utils/router';

interface GovernancePageProps {
  onNavigate: (route: PageRoute) => void;
}

export function GovernancePage({ onNavigate }: GovernancePageProps) {
  return (
    <>
      <PageHeader
        kicker="Corporate Governance"
        title="Governance, Regulatory Compliance & Risk Management"
        description="Prosperity Growth Partners Ltd. anchors its preparatory fund-management framework in fiduciary integrity, board oversight, structured risk discipline, and full alignment with Securities Board of Nepal (SEBON) regulatory expectations."
        breadcrumbLabel="Corporate Governance"
        onNavigate={onNavigate}
      />

      <Governance />

      {/* Formal Grievance Redressal & Regulatory Accountability */}
      <section aria-labelledby="grievance-heading" className="bg-white">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 py-14 sm:py-18 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-6">
              <p className="text-[13px] font-semibold text-brand-green tracking-[0.02em] mb-3">
                Stakeholder Accountability
              </p>
              <h2
                id="grievance-heading"
                className="font-editorial text-[clamp(1.65rem,2.4vw,2.25rem)] leading-[1.24] text-ink-primary text-balance"
              >
                Investor &amp; Stakeholder Grievance Redressal Channel
              </h2>
              <p className="mt-4 text-[15px] leading-[1.74] text-ink-secondary">
                In line with institutional governance standards across the Prosperity Holdings
                group, stakeholders may submit formal governance, disclosure, or conduct enquiries
                directly to the designated parent-group redressal office. Every submission is
                acknowledged and handled confidentially.
              </p>
            </div>

            <div className="lg:col-span-6 bg-canvas-secondary border border-line-subtle p-7 sm:p-8">
              <p className="text-[13px] font-semibold text-ink-primary">
                Designated Redressal Office (Prosperity Holdings Group)
              </p>
              <p className="mt-1.5 text-[14.5px] font-medium text-ink-primary">
                {GROUP_CONTACT.grievanceOfficer}
              </p>
              <p className="mt-1 text-[13.5px] text-ink-secondary">
                {GROUP_CONTACT.addressLine1}, {GROUP_CONTACT.addressLine2}
              </p>

              <div className="mt-6 pt-5 border-t border-line-subtle space-y-3 text-[14px]">
                <a
                  href={`mailto:${GROUP_CONTACT.grievanceEmail}`}
                  className="flex items-center gap-2.5 font-medium text-ink-primary hover:text-brand-green transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-brand-green shrink-0" aria-hidden="true" />
                  <span>{GROUP_CONTACT.grievanceEmail}</span>
                </a>
                <a
                  href={GROUP_CONTACT.phoneHref}
                  className="flex items-center gap-2.5 font-medium text-ink-primary hover:text-brand-green transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-brand-green shrink-0" aria-hidden="true" />
                  <span>{GROUP_CONTACT.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
