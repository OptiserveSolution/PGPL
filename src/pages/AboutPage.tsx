import { ArrowRight } from 'lucide-react';
import { CompanyOverview } from '../components/CompanyOverview';
import { PageHeader } from '../components/PageHeader';
import { COMPANY_IDENTITY } from '../data/company';
import type { PageRoute } from '../utils/router';

interface AboutPageProps {
  onNavigate: (route: PageRoute) => void;
}

const AFFILIATION_PILLARS = [
  {
    index: '01',
    title: 'Dedicated PE / VC Mandate',
    description:
      'Serves as the specialized private equity and venture capital platform anchoring Prosperity Holdings Ltd.’s capital-markets strategy in Nepal.',
  },
  {
    index: '02',
    title: 'Institutional Group Backing',
    description:
      'Supported by Prosperity Holdings Ltd.’s board oversight, multi-sector domain network, and group-level legal, financial, and investor relations functions.',
  },
  {
    index: '03',
    title: 'SEBON-Aligned Platform Preparation',
    description:
      'Actively preparing regulatory documentation, compliance systems, and fund-management protocols in line with Securities Board of Nepal expectations.',
  },
];

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <>
      <PageHeader
        kicker="About Us"
        title="Company Profile, Purpose & Group Affiliation"
        description={`Prosperity Growth Partners Ltd. is a private equity and venture capital-focused portfolio company under ${COMPANY_IDENTITY.parentName}, dedicated to disciplined fund management and long-term enterprise growth in Nepal.`}
        breadcrumbLabel="About Us"
        onNavigate={onNavigate}
      />

      <CompanyOverview />

      <section aria-labelledby="affiliation-heading" className="bg-white">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 py-14 sm:py-18 lg:py-24">
          <div className="max-w-[66ch] mb-12">
            <p className="text-[13px] font-semibold text-brand-green tracking-[0.02em] mb-3">
              Strategic Role Within the Group
            </p>
            <h2
              id="affiliation-heading"
              className="font-editorial text-[clamp(1.75rem,2.5vw,2.35rem)] leading-[1.24] text-ink-primary text-balance"
            >
              Positioned for Responsible Capital Formation in Nepal
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 border-t border-b border-line-subtle">
            {AFFILIATION_PILLARS.map((pillar, idx) => (
              <div
                key={pillar.title}
                className={`py-8 ${
                  idx > 0
                    ? 'border-t md:border-t-0 md:border-l border-line-subtle md:pl-8'
                    : ''
                } ${idx < AFFILIATION_PILLARS.length - 1 ? 'md:pr-8' : ''}`}
              >
                <span className="font-editorial text-[20px] text-brand-green tabular-nums">
                  {pillar.index}.
                </span>
                <h3 className="mt-3 text-[18px] font-semibold text-ink-primary">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-[1.72] text-ink-secondary">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 sm:mt-12 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
            <a
              href="/leadership"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/leadership');
              }}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[48px] text-[14px] font-semibold text-white bg-brand-green hover:bg-brand-green-dark transition-colors rounded-[2px]"
            >
              Meet Our Leadership
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
            <a
              href="/investment-strategy"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/investment-strategy');
              }}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[48px] text-[14px] font-semibold text-forest-deep bg-white border border-forest-deep hover:bg-forest-deep hover:text-white transition-colors rounded-[2px]"
            >
              Explore Investment Strategy
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
