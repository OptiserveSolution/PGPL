import { ArrowDown, ArrowRight, Building2 } from 'lucide-react';
import { COMPANY_IDENTITY, VERIFIED_LEADERS, type LeaderProfile } from '../data/company';
import { ResilientImage } from './ResilientImage';
import { ScrollReveal } from './ScrollReveal';
import type { PageRoute } from '../utils/router';

interface ProfessionalPositionsProps {
  /** 'homepage' includes portraits and links to /leadership; 'directory' keeps cards crisp with jump links to full profiles below. */
  variant?: 'homepage' | 'directory';
  onNavigate?: (route: PageRoute) => void;
  sectionId?: string;
}

function getLeader(id: string): LeaderProfile | undefined {
  return VERIFIED_LEADERS.find((leader) => leader.id === id);
}

export function ProfessionalPositions({
  variant = 'directory',
  onNavigate,
  sectionId = 'professional-positions',
}: ProfessionalPositionsProps) {
  const parentChairman = getLeader('rajendra-ghimire');
  const pgpLeaders = [
    {
      leader: getLeader('kamal-prasad-nepal'),
      title: 'Executive Chairman',
      badge: 'Executive Head',
      isExecutiveHead: true,
    },
    {
      leader: getLeader('gudakhar-sapkota'),
      title: 'Director',
      badge: 'Board Appointment 01',
      isExecutiveHead: false,
    },
    {
      leader: getLeader('chandramani-niroula'),
      title: 'Director',
      badge: 'Board Appointment 02',
      isExecutiveHead: false,
    },
  ].filter((item): item is { leader: LeaderProfile; title: string; badge: string; isExecutiveHead: boolean } =>
    Boolean(item.leader)
  );

  const isHomepage = variant === 'homepage';

  const handleLinkToLeadership = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (onNavigate) {
      event.preventDefault();
      onNavigate('/leadership');
    }
  };

  return (
    <section
      id={sectionId}
      aria-labelledby={`${sectionId}-heading`}
      className={
        isHomepage
          ? 'bg-white border-b border-line-subtle overflow-x-clip'
          : 'bg-canvas-secondary border-b border-line-subtle overflow-x-clip'
      }
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 py-14 sm:py-18 lg:py-24">
        {/* Section Header */}
        <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-9 border-b border-line-subtle">
          <div className="max-w-[66ch]">
            <div className="flex items-center gap-3 mb-3">
              <span className="h-[2px] w-6 bg-brand-red shrink-0" aria-hidden="true" />
              <p className="text-[13px] font-semibold text-brand-green tracking-[0.02em]">
                Corporate Leadership Structure
              </p>
            </div>
            <h2
              id={`${sectionId}-heading`}
              className="font-editorial text-[clamp(1.75rem,2.5vw,2.35rem)] leading-[1.24] text-ink-primary text-balance"
            >
              Professional Positions
            </h2>
            <p className="mt-3 text-[15px] leading-[1.7] text-ink-secondary">
              Official governance hierarchy across the parent holding group,{' '}
              {COMPANY_IDENTITY.parentName}, and its operating subsidiary, {COMPANY_IDENTITY.name}.
            </p>
          </div>

          {isHomepage && (
            <a
              href="/leadership"
              onClick={handleLinkToLeadership}
              className="inline-flex items-center gap-2 text-[14px] font-semibold text-brand-green hover:text-brand-green-dark transition-colors whitespace-nowrap shrink-0"
            >
              Full Leadership Profiles
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
          )}
        </ScrollReveal>

        {/* 1-over-3 Organizational Hierarchy Pyramid */}
        <div className="mt-10 lg:mt-12 flex flex-col items-center">
          {/* TIER 1 (1): Parent Holding Company — Centered Apex Card */}
          <ScrollReveal
            variant="scale-up"
            delay={0}
            className="w-full max-w-[760px]"
          >
            <div
              aria-label="Parent Group: Prosperity Holdings Ltd."
              className="card-lift w-full bg-forest-deep text-white border border-forest-deep rounded-[2px] overflow-hidden shadow-[0_1px_2px_rgba(18,61,44,0.08)]"
            >
            {/* Entity Header Bar */}
            <div className="px-4 sm:px-6 lg:px-8 py-3.5 bg-forest-surface border-b border-white/12 flex flex-wrap items-center justify-between gap-2.5">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 min-w-0">
                <Building2 className="w-4 h-4 text-[#C6D6CE] shrink-0" aria-hidden="true" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#B8CBC1] tabular-nums">
                  01 · Parent Group
                </span>
                <span className="hidden sm:inline text-white/25" aria-hidden="true">
                  |
                </span>
                <h3 className="font-editorial text-[16px] sm:text-[18px] text-white leading-[1.25]">
                  {COMPANY_IDENTITY.parentName}
                </h3>
              </div>
              <span className="inline-flex items-center px-2.5 py-0.5 text-[10.5px] font-semibold uppercase tracking-[0.09em] text-white bg-white/10 border border-white/20 rounded-[2px] whitespace-nowrap">
                Group Leadership
              </span>
            </div>

            {/* Parent Chairman */}
            {parentChairman && (
              <div className="px-6 sm:px-8 py-7 sm:py-8">
                <div
                  className={
                    isHomepage
                      ? 'flex flex-col sm:flex-row items-center sm:items-center gap-6 sm:gap-8 text-center sm:text-left'
                      : 'flex flex-col sm:flex-row sm:items-center justify-between gap-5 text-center sm:text-left'
                  }
                >
                  {isHomepage && (
                    <div className="w-28 h-28 sm:w-32 sm:h-32 shrink-0 bg-[#EAEEE9] border border-white/20 overflow-hidden rounded-[2px]">
                      <ResilientImage
                        src={parentChairman.portraitSrc}
                        alt={parentChairman.portraitAlt}
                        fallbackLabel={parentChairman.name}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                  )}

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-center sm:justify-start gap-2.5 mb-2">
                      <span className="h-[2px] w-5 bg-brand-red shrink-0" aria-hidden="true" />
                      <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#C6D6CE]">
                        Highest-Level Group Position
                      </p>
                    </div>
                    <p className="font-editorial text-[clamp(1.5rem,2.3vw,1.95rem)] text-white leading-[1.2]">
                      Chairman
                    </p>
                    <p className="mt-2 text-[17.5px] sm:text-[18.5px] font-semibold text-white">
                      {parentChairman.name}
                    </p>
                    <p className="mt-1 text-[12.5px] text-[#C6D6CE]">
                      {parentChairman.qualifications}
                    </p>
                    <p className="mt-3 pt-3 border-t border-white/12 text-[12.5px] text-[#B8CBC1]">
                      {parentChairman.secondaryRole}
                    </p>
                  </div>

                  {!isHomepage && (
                    <a
                      href={`#leader-${parentChairman.id}`}
                      className="inline-flex items-center justify-center gap-1.5 text-[13px] font-semibold text-white hover:text-[#C6D6CE] transition-colors whitespace-nowrap shrink-0"
                    >
                      View profile
                      <ArrowDown className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            )}
            </div>
          </ScrollReveal>

          {/* Architectural Branching Connector (1 → 3) — Animated Line Drawing */}
          <div aria-hidden="true" className="w-full flex flex-col items-center select-none">
            <ScrollReveal variant="rule-y" delay={120} className="w-px h-5 sm:h-6 bg-line-subtle" />
            <ScrollReveal
              variant="scale-up"
              delay={200}
              className="px-3.5 py-1 bg-white border border-line-subtle rounded-[2px] text-[10.5px] font-semibold uppercase tracking-[0.11em] text-ink-secondary"
            >
              Subsidiary / Operating Company
            </ScrollReveal>
            <ScrollReveal variant="rule-y" delay={260} className="w-px h-5 sm:h-6 bg-line-subtle" />
            {/* Horizontal hairline bracket fanning out from center to the 3 subsidiary positions on desktop */}
            <div className="hidden md:grid grid-cols-3 w-full">
              <div className="flex flex-col items-end">
                <ScrollReveal variant="rule-x-right" delay={320} className="w-1/2 h-px bg-line-subtle" />
                <div className="w-1/2 flex justify-start">
                  <ScrollReveal variant="rule-y" delay={380} className="w-px h-4 bg-line-subtle" />
                </div>
              </div>
              <div className="flex flex-col items-center">
                <ScrollReveal variant="rule-center" delay={300} className="w-full h-px bg-line-subtle" />
                <ScrollReveal variant="rule-y" delay={380} className="w-px h-4 bg-line-subtle" />
              </div>
              <div className="flex flex-col items-start">
                <ScrollReveal variant="rule-x" delay={320} className="w-1/2 h-px bg-line-subtle" />
                <div className="w-1/2 flex justify-end">
                  <ScrollReveal variant="rule-y" delay={380} className="w-px h-4 bg-line-subtle" />
                </div>
              </div>
            </div>
          </div>

          {/* TIER 2 (3): Subsidiary / Operating Company */}
          <ScrollReveal variant="fade-up" delay={220} className="w-full">
            <div
              aria-label="Subsidiary / Operating Company: Prosperity Growth Partners Ltd."
              className="w-full bg-white border border-line-subtle border-t-[3px] border-t-brand-green rounded-[2px] overflow-hidden"
            >
            {/* Entity Header Bar */}
            <div className="px-4 sm:px-6 lg:px-8 py-3.5 bg-canvas-secondary border-b border-line-subtle flex flex-wrap items-center justify-between gap-2.5">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 min-w-0">
                <Building2 className="w-4 h-4 text-brand-green shrink-0" aria-hidden="true" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-brand-green tabular-nums">
                  02 · Subsidiary / Operating Company
                </span>
                <span className="hidden sm:inline text-line-subtle" aria-hidden="true">
                  |
                </span>
                <h3 className="font-editorial text-[16px] sm:text-[18px] text-ink-primary leading-[1.25]">
                  {COMPANY_IDENTITY.name}
                </h3>
              </div>
              <span className="inline-flex items-center px-2.5 py-0.5 text-[10.5px] font-semibold uppercase tracking-[0.09em] text-ink-secondary bg-white border border-line-subtle rounded-[2px] whitespace-nowrap">
                Board &amp; Executive Leadership
              </span>
            </div>

            {/* 3 Equal-Width Leadership Columns */}
            <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-line-subtle">
              {pgpLeaders.map(({ leader, title, badge, isExecutiveHead }, index) => (
                <ScrollReveal
                  key={leader.id}
                  variant="fade-up"
                  delay={260 + index * 110}
                  className={`px-5 md:px-5 lg:px-7 py-7 sm:py-8 flex flex-col justify-between gap-6 transition-colors duration-200 hover:bg-canvas-secondary/50 ${
                    isExecutiveHead ? 'bg-[#FBFDFB]' : 'bg-white'
                  }`}
                >
                  <div className="flex flex-col items-center md:items-start text-center md:text-left">
                    <span
                      className={`inline-flex items-center text-[10.5px] font-semibold uppercase tracking-[0.11em] tabular-nums mb-4 ${
                        isExecutiveHead ? 'text-brand-green' : 'text-ink-secondary'
                      }`}
                    >
                      {isExecutiveHead && (
                        <span
                          className="w-4 h-[2px] bg-brand-green mr-2 shrink-0"
                          aria-hidden="true"
                        />
                      )}
                      {badge}
                    </span>

                    {isHomepage && (
                      <div className="w-28 h-28 sm:w-32 sm:h-32 bg-[#F3F5F2] border border-line-subtle overflow-hidden rounded-[2px] mb-5">
                        <ResilientImage
                          src={leader.portraitSrc}
                          alt={leader.portraitAlt}
                          fallbackLabel={leader.name}
                          className="w-full h-full object-cover object-top"
                        />
                      </div>
                    )}

                    <p
                      className={`font-editorial leading-[1.25] text-ink-primary ${
                        isExecutiveHead ? 'text-[22px]' : 'text-[20.5px]'
                      }`}
                    >
                      {title}
                    </p>
                    <p className="mt-2 text-[16.5px] font-semibold text-ink-primary">
                      {leader.name}
                    </p>
                    <p className="mt-1 text-[12.5px] font-medium text-ink-secondary">
                      {leader.qualifications}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-line-subtle flex flex-col items-center md:items-start gap-2.5 text-center md:text-left">
                    <div>
                      <p className="text-[10.5px] font-semibold uppercase tracking-[0.09em] text-ink-secondary">
                        Parent Group Role
                      </p>
                      <p className="mt-0.5 text-[13px] leading-[1.45] text-ink-primary">
                        {leader.secondaryRole}
                      </p>
                    </div>

                    {!isHomepage && (
                      <a
                        href={`#leader-${leader.id}`}
                        className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-brand-green hover:text-brand-green-dark transition-colors whitespace-nowrap mt-1"
                      >
                        View profile
                        <ArrowDown className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </ScrollReveal>
              ))}
            </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
