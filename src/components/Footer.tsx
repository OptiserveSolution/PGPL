import { ArrowUpRight } from 'lucide-react';
import {
  COMPANY_ASSETS,
  COMPANY_IDENTITY,
  GROUP_CONTACT,
  type EnquiryType,
  type LegalDocumentKey,
} from '../data/company';
import type { PageRoute } from '../utils/router';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
  onSelectInvestorAction: (enquiryType: EnquiryType, defaultSubject: string) => void;
  onOpenLegal: (docKey: LegalDocumentKey) => void;
}

const COMPANY_LINKS: { route: PageRoute; label: string }[] = [
  { route: '/', label: 'Home' },
  { route: '/about', label: 'About Us' },
  { route: '/leadership', label: 'Leadership' },
  { route: '/governance', label: 'Corporate Governance' },
  { route: '/careers', label: 'Careers' },
];

const INVESTMENT_LINKS: { route: PageRoute; label: string }[] = [
  { route: '/investment-strategy', label: 'Investment Strategy' },
  { route: '/funds', label: 'Our Funds' },
  { route: '/investor-relations', label: 'Investor Relations' },
  { route: '/news-insights', label: 'News & Insights' },
  { route: '/contact', label: 'Contact Us' },
];

export function Footer({
  onNavigate,
  onSelectInvestorAction,
  onOpenLegal,
}: FooterProps) {
  const currentYear = new Date().getFullYear();

  const handleLink = (route: PageRoute, event: React.MouseEvent) => {
    event.preventDefault();
    onNavigate(route);
  };

  return (
    <footer className="bg-forest-deep text-white border-t border-white/15">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 pt-12 pb-8 sm:pt-16 sm:pb-10 lg:pt-20 lg:pb-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 sm:gap-10 pb-10 sm:pb-14 border-b border-white/15">
          {/* Brand Column */}
          <div className="sm:col-span-2 lg:col-span-4">
            <a
              href="/"
              onClick={(e) => handleLink('/', e)}
              aria-label={`${COMPANY_IDENTITY.name} — Home`}
              className="inline-block bg-white px-5 py-3.5 rounded-[2px]"
            >
              <img
                src={COMPANY_ASSETS.logoTrimmed}
                alt={COMPANY_IDENTITY.name}
                width={82}
                height={96}
                loading="lazy"
                decoding="async"
                className="h-24 w-auto object-contain"
              />
            </a>

            <p className="mt-5 text-[14px] leading-[1.72] text-[#C6D6CE] max-w-[38ch]">
              {COMPANY_IDENTITY.shortDescription}
            </p>

            <div className="mt-5">
              <a
                href={COMPANY_IDENTITY.parentUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-white hover:text-[#C6D6CE] transition-colors"
              >
                {COMPANY_IDENTITY.parentName} (Parent Company)
                <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Company Links */}
          <div className="lg:col-span-2">
            <h3 className="text-[13px] font-semibold text-white tracking-[0.02em] mb-4">
              Company
            </h3>
            <ul className="space-y-2.5 text-[14px] text-[#C6D6CE]">
              {COMPANY_LINKS.map((item) => (
                <li key={item.route}>
                  <a
                    href={item.route}
                    onClick={(e) => handleLink(item.route, e)}
                    className="hover:text-white transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Investments & Investor Relations Links */}
          <div className="lg:col-span-3">
            <h3 className="text-[13px] font-semibold text-white tracking-[0.02em] mb-4">
              Investments &amp; Relations
            </h3>
            <ul className="space-y-2.5 text-[14px] text-[#C6D6CE]">
              {INVESTMENT_LINKS.map((item) => (
                <li key={item.route}>
                  <a
                    href={item.route}
                    onClick={(e) => handleLink(item.route, e)}
                    className="hover:text-white transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li className="pt-1">
                <button
                  type="button"
                  onClick={() =>
                    onSelectInvestorAction(
                      'Request Investor Deck',
                      'Request for Institutional Investor Deck — Prosperity Growth Partners Ltd.'
                    )
                  }
                  className="text-left font-medium text-white hover:text-[#C6D6CE] transition-colors cursor-pointer"
                >
                  Request Investor Deck →
                </button>
              </li>
            </ul>
          </div>

          {/* Group Contact Column */}
          <div className="lg:col-span-3">
            <h3 className="text-[13px] font-semibold text-white tracking-[0.02em] mb-4">
              Group Contact Details
            </h3>
            <address className="not-italic space-y-2.5 text-[14px] leading-[1.65] text-[#C6D6CE]">
              <p className="text-[12.5px] text-[#9FB8AC]">
                Prosperity Holdings Ltd. (Parent Group)
              </p>
              <p>{GROUP_CONTACT.fullAddress}</p>
              <p>
                <a
                  href={GROUP_CONTACT.phoneHref}
                  className="hover:text-white transition-colors tabular-nums"
                >
                  {GROUP_CONTACT.phoneDisplay}
                </a>
              </p>
              <p>
                <a
                  href={`mailto:${GROUP_CONTACT.email}`}
                  className="hover:text-white transition-colors break-all"
                >
                  {GROUP_CONTACT.email}
                </a>
              </p>
            </address>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-6 sm:pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[13px] text-[#B8CBC1]">
          <p>
            © {currentYear} {COMPANY_IDENTITY.name} All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="py-1 hover:text-white transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="py-1 hover:text-white transition-colors cursor-pointer"
            >
              Terms of Use
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('disclaimer')}
              className="py-1 hover:text-white transition-colors cursor-pointer"
            >
              Disclaimer
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
