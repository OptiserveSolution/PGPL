import { ArrowUpRight } from 'lucide-react';
import { COMPANY_ASSETS, COMPANY_FACTS, COMPANY_IDENTITY } from '../data/company';
import { ResilientImage } from './ResilientImage';
import { ScrollReveal } from './ScrollReveal';

export function CompanyOverview() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="bg-canvas-secondary border-b border-line-subtle overflow-x-clip"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 py-14 sm:py-18 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Editorial Narrative Column */}
          <ScrollReveal variant="fade-left" className="lg:col-span-7">
            <p className="text-[13px] font-semibold text-brand-green tracking-[0.02em] mb-3">
              Company Overview
            </p>

            <h2
              id="about-heading"
              className="font-editorial text-[clamp(1.75rem,2.6vw,2.4rem)] leading-[1.24] text-ink-primary text-balance"
            >
              Anchoring Institutional Private Equity and Venture Strategy in Nepal
            </h2>

            <div className="mt-7 space-y-5 text-[15.5px] leading-[1.78] text-ink-secondary max-w-[64ch]">
              <p>
                <strong className="font-semibold text-ink-primary">
                  {COMPANY_IDENTITY.name}
                </strong>{' '}
                is a private equity and venture capital-focused company operating under{' '}
                <strong className="font-semibold text-ink-primary">
                  {COMPANY_IDENTITY.parentName}
                </strong>
                , a Nepal-based holding and asset-management group dedicated to deploying collective
                capital across productive sectors of the national economy.
              </p>

              <p>
                Within Prosperity Holdings Ltd.’s broader investment architecture, Prosperity Growth
                Partners Ltd. is structured as a dedicated fund-management venture designed to
                anchor the group’s private equity and venture capital mandate. Its approach brings
                together experienced capital-markets and fund-management professionals committed to
                disciplined execution, structured oversight, and institutional governance.
              </p>

              <p>
                In preparing to manage specialized investment vehicles under the regulatory
                framework of the Securities Board of Nepal (SEBON), the company prioritizes
                responsible capital deployment, rigorous risk assessment, and long-term partnership
                with high-potential Nepalese enterprises capable of achieving sustainable, scalable
                growth.
              </p>
            </div>

            {/* Structured Institutional Facts Ledger */}
            <dl className="mt-10 border-t border-line-subtle divide-y divide-line-subtle">
              {COMPANY_FACTS.map((fact) => (
                <div
                  key={fact.label}
                  className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4"
                >
                  <dt className="sm:col-span-5 text-[13px] font-semibold text-ink-secondary">
                    {fact.label}
                  </dt>
                  <dd className="sm:col-span-7 text-[14px] font-medium text-ink-primary">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-8">
              <a
                href={COMPANY_IDENTITY.parentProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-brand-green hover:text-brand-green-dark transition-colors"
              >
                View official profile on Prosperity Holdings Ltd.
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </ScrollReveal>

          {/* Supporting Editorial Photography Column */}
          <ScrollReveal variant="fade-right" delay={120} className="lg:col-span-5 flex flex-col">
            <figure>
              <ScrollReveal variant="clip" delay={160} className="aspect-[4/3] bg-white border border-line-subtle overflow-hidden">
                <ResilientImage
                  src={COMPANY_ASSETS.overviewPhoto}
                  alt="Quiet institutional executive conference room with dark walnut table, bound financial reports, and daylight overlooking green hills"
                  fallbackLabel="Institutional Boardroom Environment"
                  className="w-full h-full object-cover"
                />
              </ScrollReveal>
              <figcaption className="mt-2.5 text-[12px] text-ink-secondary">
                Illustrative corporate boardroom environment. Dedicated office photography will be
                published upon confirmation.
              </figcaption>
            </figure>

            <div className="mt-8 p-6 bg-white border border-line-subtle">
              <p className="text-[13px] font-semibold text-ink-primary mb-2">
                Relationship with {COMPANY_IDENTITY.parentName}
              </p>
              <p className="text-[14px] leading-[1.7] text-ink-secondary">
                Prosperity Holdings Ltd. serves as the parent holding and asset-management group
                providing institutional backing, governance alignment, and shared investor
                relations infrastructure while Prosperity Growth Partners Ltd. completes its
                regulatory licensing process with SEBON.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
