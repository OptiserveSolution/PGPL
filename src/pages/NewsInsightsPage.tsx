import { useState } from 'react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { COMPANY_IDENTITY, NEWS_ITEMS, type NewsCategory } from '../data/company';
import type { PageRoute } from '../utils/router';

interface NewsInsightsPageProps {
  onNavigate: (route: PageRoute) => void;
}

type FilterCategory = 'All' | NewsCategory;

const CATEGORIES: FilterCategory[] = [
  'All',
  'Official Announcement',
  'Group Update',
  'Publication & Briefing',
];

export function NewsInsightsPage({ onNavigate }: NewsInsightsPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<FilterCategory>('All');
  const [expandedId, setExpandedId] = useState<string | null>(NEWS_ITEMS[0]?.id ?? null);

  const visibleItems =
    selectedCategory === 'All'
      ? NEWS_ITEMS
      : NEWS_ITEMS.filter((item) => item.category === selectedCategory);

  return (
    <>
      <PageHeader
        kicker="News & Insights"
        title="Company Announcements & Capital-Markets Perspectives"
        description="Verified announcements, regulatory milestones, and group publications sourced from Prosperity Holdings Ltd. and Prosperity Growth Partners Ltd."
        breadcrumbLabel="News & Insights"
        onNavigate={onNavigate}
      />

      <section aria-labelledby="news-list-heading" className="bg-white">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 py-12 sm:py-14 lg:py-20">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-line-subtle">
            <h2 id="news-list-heading" className="sr-only">
              Published Announcements and Updates
            </h2>

            <div
              role="tablist"
              aria-label="Filter announcements by category"
              className="flex flex-wrap items-center gap-1 p-1 w-full sm:w-auto bg-canvas-secondary border border-line-subtle rounded-[2px]"
            >
              {CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    role="tab"
                    type="button"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-3 sm:px-3.5 py-2 min-h-[40px] text-[12.5px] sm:text-[13px] font-semibold transition-colors rounded-[2px] cursor-pointer text-left sm:whitespace-nowrap ${
                      active
                        ? 'bg-forest-deep text-white'
                        : 'text-ink-secondary hover:text-ink-primary'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <a
              href={COMPANY_IDENTITY.parentNewsroomUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-brand-green hover:text-brand-green-dark transition-colors whitespace-nowrap"
            >
              Prosperity Holdings Newsroom
              <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
          </div>

          <div className="divide-y divide-line-subtle border-b border-line-subtle">
            {visibleItems.map((item) => {
              const isExpanded = expandedId === item.id;
              return (
                <article
                  key={item.id}
                  className="py-8 lg:py-10 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-10"
                >
                  <div className="lg:col-span-3">
                    <p className="text-[12.5px] font-semibold text-brand-green">
                      {item.category}
                    </p>
                    <p className="mt-1 text-[12.5px] text-ink-secondary leading-[1.5]">
                      {item.dateLabel}
                    </p>
                  </div>

                  <div className="lg:col-span-9">
                    <h3 className="font-editorial text-[22px] sm:text-[24px] text-ink-primary leading-[1.3]">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-[15px] leading-[1.74] text-ink-secondary max-w-[68ch]">
                      {item.excerpt}
                    </p>

                    {isExpanded && (
                      <div className="mt-5 pt-5 border-t border-line-subtle space-y-4 text-[14.5px] leading-[1.76] text-ink-secondary max-w-[68ch]">
                        {item.body.map((paragraph, idx) => (
                          <p key={idx}>{paragraph}</p>
                        ))}
                      </div>
                    )}

                    <div className="mt-5 flex flex-wrap items-center gap-6">
                      <button
                        type="button"
                        aria-expanded={isExpanded}
                        onClick={() => setExpandedId(isExpanded ? null : item.id)}
                        className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-brand-green hover:text-brand-green-dark transition-colors cursor-pointer"
                      >
                        <span>{isExpanded ? 'Hide Summary' : 'Read Full Summary'}</span>
                        <ChevronDown
                          className={`w-4 h-4 transition-transform duration-150 ${
                            isExpanded ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>

                      <a
                        href={item.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[13px] font-medium text-ink-secondary hover:text-ink-primary transition-colors"
                      >
                        Source: {item.sourceLabel}
                        <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <p className="mt-8 text-[13px] leading-[1.68] text-ink-secondary max-w-[78ch]">
            Publication Integrity Note: Only verified milestones published via Prosperity Holdings
            Ltd. and factual capital-markets context are displayed above. Sector research
            publications are currently listed as forthcoming by the parent group.
          </p>
        </div>
      </section>
    </>
  );
}
