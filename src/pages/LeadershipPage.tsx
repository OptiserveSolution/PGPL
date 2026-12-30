import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { ProfessionalPositions } from '../components/ProfessionalPositions';
import { ResilientImage } from '../components/ResilientImage';
import { COMPANY_IDENTITY, VERIFIED_LEADERS, type LeaderScope } from '../data/company';
import type { PageRoute } from '../utils/router';

interface LeadershipPageProps {
  onNavigate: (route: PageRoute) => void;
}

type FilterOption = 'all' | LeaderScope;

export function LeadershipPage({ onNavigate }: LeadershipPageProps) {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('all');

  const groupLeaders = VERIFIED_LEADERS.filter((l) => l.scope === 'parent-group');
  const chairmanGhimire = groupLeaders.find((l) => l.id === 'rajendra-ghimire');
  const otherGroupLeaders = groupLeaders.filter((l) => l.id !== 'rajendra-ghimire');
  const pgpLeaders = VERIFIED_LEADERS.filter((l) => l.scope === 'pgp');

  const showGroup = activeFilter === 'all' || activeFilter === 'parent-group';
  const showPgp = activeFilter === 'all' || activeFilter === 'pgp';

  return (
    <>
      <PageHeader
        kicker="Leadership"
        title="Board of Directors & Group Executive Stewardship"
        description="Official corporate leadership hierarchy spanning Prosperity Holdings Ltd. (Parent Group) and its operating subsidiary, Prosperity Growth Partners Ltd., alongside senior parent-group investment oversight."
        breadcrumbLabel="Leadership"
        onNavigate={onNavigate}
      />

      {/* Interactive Scope Filter Bar */}
      <section aria-label="Filter leadership directory" className="bg-white border-b border-line-subtle">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 py-5 sm:py-6 flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Leadership scope filter"
            className="flex flex-wrap items-center gap-1 p-1 w-full sm:w-auto bg-canvas-secondary border border-line-subtle rounded-[2px]"
          >
            {(
              [
                { id: 'all', label: 'All Leadership (7)' },
                { id: 'parent-group', label: 'Prosperity Holdings Ltd. (4)' },
                { id: 'pgp', label: 'Prosperity Growth Partners Ltd. (3)' },
              ] as { id: FilterOption; label: string }[]
            ).map((tab) => {
              const selected = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`px-3 sm:px-4 py-2 min-h-[40px] text-[12.5px] sm:text-[13px] font-semibold transition-colors rounded-[2px] cursor-pointer text-left sm:whitespace-nowrap ${
                    selected
                      ? 'bg-forest-deep text-white'
                      : 'text-ink-secondary hover:text-ink-primary'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <a
            href={COMPANY_IDENTITY.parentLeadershipUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-brand-green hover:text-brand-green-dark transition-colors whitespace-nowrap"
          >
            Official Prosperity Holdings Directory
            <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* Executive Corporate Leadership Hierarchy */}
      {activeFilter === 'all' && <ProfessionalPositions variant="directory" />}

      {/* Band 1: Parent Group Chairmanship (Dr. Rajendra Ghimire) & Executive Investment Oversight */}
      {showGroup && (
        <section
          aria-labelledby="group-leadership-heading"
          className="bg-white border-b border-line-subtle"
        >
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 py-14 sm:py-16 lg:py-22">
            <div className="max-w-[74ch] pb-10 border-b border-line-subtle">
              <p className="text-[13px] font-semibold text-brand-green tracking-[0.02em] mb-2">
                01 · Parent Holding Company Stewardship
              </p>
              <h2
                id="group-leadership-heading"
                className="font-editorial text-[clamp(1.65rem,2.4vw,2.25rem)] leading-[1.25] text-ink-primary"
              >
                {COMPANY_IDENTITY.parentName} (Parent Group)
              </h2>
              <p className="mt-3 text-[15px] leading-[1.72] text-ink-secondary">
                The leaders below hold verified Chairmanship and senior executive roles at the
                parent holding company, {COMPANY_IDENTITY.parentName}, providing strategic
                governance, legal structuring, investment evaluation, and financial oversight across
                the group.
              </p>
            </div>

            {/* Featured Parent Group Chairman: Dr. Rajendra Ghimire */}
            {chairmanGhimire && (
              <article
                id={`leader-${chairmanGhimire.id}`}
                className="scroll-mt-24 mt-10 bg-canvas-secondary border border-line-subtle border-l-[3px] border-l-forest-deep p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center"
              >
                <div className="lg:col-span-4">
                  <div className="aspect-[4/4] bg-white border border-line-subtle overflow-hidden max-w-[360px] mx-auto lg:mx-0">
                    <ResilientImage
                      src={chairmanGhimire.portraitSrc}
                      alt={chairmanGhimire.portraitAlt}
                      fallbackLabel={chairmanGhimire.name}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                </div>

                <div className="lg:col-span-8">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="h-[2px] w-6 bg-brand-red shrink-0" aria-hidden="true" />
                    <p className="text-[12.5px] font-semibold text-brand-green">
                      {chairmanGhimire.primaryRole}
                    </p>
                  </div>

                  <h3 className="font-editorial text-[26px] sm:text-[28px] text-ink-primary leading-[1.25]">
                    {chairmanGhimire.name}
                  </h3>

                  <p className="mt-2 text-[13.5px] font-semibold text-ink-secondary">
                    {chairmanGhimire.qualifications}
                  </p>

                  <p className="mt-1 text-[13px] text-ink-secondary">
                    {chairmanGhimire.secondaryRole}
                  </p>

                  <p className="mt-5 pt-5 border-t border-line-subtle text-[15px] leading-[1.76] text-ink-secondary max-w-[64ch]">
                    {chairmanGhimire.summary}
                  </p>

                  <p className="mt-5 text-[13px] font-semibold text-ink-primary">
                    {chairmanGhimire.focusAreas.join(' · ')}
                  </p>
                </div>
              </article>
            )}

            {/* Senior Parent-Group Executive & Investment Team */}
            <div className="mt-12">
              <p className="text-[12px] font-semibold uppercase tracking-[0.11em] text-ink-secondary mb-6">
                Senior Group Executive &amp; Investment Oversight
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                {otherGroupLeaders.map((leader) => (
                  <article
                    key={leader.id}
                    id={`leader-${leader.id}`}
                    className="scroll-mt-24 bg-canvas-secondary border border-line-subtle p-6 flex flex-col"
                  >
                    <div className="aspect-[4/4] bg-white border border-line-subtle overflow-hidden mb-5">
                      <ResilientImage
                        src={leader.portraitSrc}
                        alt={leader.portraitAlt}
                        fallbackLabel={leader.name}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                    <p className="text-[12.5px] font-semibold text-brand-green">
                      {leader.primaryRole}
                    </p>
                    <h3 className="mt-1.5 font-editorial text-[20px] text-ink-primary leading-[1.3]">
                      {leader.name}
                    </h3>
                    <p className="mt-1.5 text-[13px] font-medium text-ink-secondary">
                      {leader.qualifications}
                    </p>
                    <p className="mt-1 text-[12.5px] text-ink-secondary">
                      {leader.secondaryRole}
                    </p>
                    <p className="mt-4 pt-4 border-t border-line-subtle text-[14px] leading-[1.7] text-ink-secondary flex-1">
                      {leader.summary}
                    </p>
                    <p className="mt-4 text-[12.5px] font-medium text-ink-primary">
                      {leader.focusAreas.join(' · ')}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Band 2: Verified Prosperity Growth Partners Ltd. Board & Executive Leadership */}
      {showPgp && (
        <section
          aria-labelledby="pgp-board-heading"
          className="bg-canvas-secondary border-b border-line-subtle"
        >
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 py-14 sm:py-16 lg:py-22">
            <div className="max-w-[70ch] pb-10 border-b border-line-subtle">
              <p className="text-[13px] font-semibold text-brand-green tracking-[0.02em] mb-2">
                02 · Subsidiary / Operating Company
              </p>
              <h2
                id="pgp-board-heading"
                className="font-editorial text-[clamp(1.65rem,2.4vw,2.25rem)] leading-[1.25] text-ink-primary"
              >
                {COMPANY_IDENTITY.name} — Board &amp; Executive Leadership
              </h2>
              <p className="mt-3 text-[15px] leading-[1.72] text-ink-secondary">
                Individuals explicitly identified in official Prosperity Holdings Ltd. publications
                as holding executive or director appointments at {COMPANY_IDENTITY.name}.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {pgpLeaders.map((leader) => (
                <article
                  key={leader.id}
                  id={`leader-${leader.id}`}
                  className="scroll-mt-24 bg-white border border-line-subtle p-6 flex flex-col"
                >
                  <div className="aspect-[4/4] bg-canvas-secondary border border-line-subtle overflow-hidden mb-5">
                    <ResilientImage
                      src={leader.portraitSrc}
                      alt={leader.portraitAlt}
                      fallbackLabel={leader.name}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <p className="text-[12.5px] font-semibold text-brand-green">
                    {leader.primaryRole}
                  </p>
                  <h3 className="mt-1.5 font-editorial text-[21px] text-ink-primary leading-[1.3]">
                    {leader.name}
                  </h3>
                  <p className="mt-1.5 text-[13px] font-medium text-ink-secondary">
                    {leader.qualifications}
                  </p>
                  <p className="mt-1 text-[12.5px] text-ink-secondary">
                    Parent group role: {leader.secondaryRole}
                  </p>
                  <p className="mt-4 pt-4 border-t border-line-subtle text-[14.5px] leading-[1.72] text-ink-secondary flex-1">
                    {leader.summary}
                  </p>
                  <p className="mt-4 text-[12.5px] font-medium text-ink-primary">
                    {leader.focusAreas.join(' · ')}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
