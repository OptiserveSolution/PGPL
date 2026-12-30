import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { COMPANY_ASSETS, COMPANY_IDENTITY, type EnquiryType } from '../data/company';
import { ROUTE_CATALOG, type PageRoute } from '../utils/router';
import { ScrollProgressBar } from './ScrollProgressBar';

interface HeaderProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
  onInvestorEnquiry: (enquiryType?: EnquiryType, defaultSubject?: string) => void;
}

type DropdownKey = 'about' | 'investments' | null;

const ABOUT_MENU: PageRoute[] = ['/about', '/leadership', '/governance'];
const INVESTMENTS_MENU: PageRoute[] = ['/investment-strategy', '/funds'];
const DIRECT_LINKS: { route: PageRoute; label: string }[] = [
  { route: '/investor-relations', label: 'Investor Relations' },
  { route: '/news-insights', label: 'News & Insights' },
  { route: '/careers', label: 'Careers' },
  { route: '/contact', label: 'Contact' },
];

const MOBILE_ALL_LINKS: PageRoute[] = [
  '/',
  '/about',
  '/investment-strategy',
  '/funds',
  '/leadership',
  '/governance',
  '/investor-relations',
  '/news-insights',
  '/careers',
  '/contact',
];

export function Header({ currentRoute, onNavigate, onInvestorEnquiry }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<DropdownKey>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 24;
      setIsScrolled((prev) => (prev === next ? prev : next));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenDropdown(null);
        setMobileMenuOpen(false);
      }
    };

    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Close mobile drawer when resizing to desktop and lock body scroll while open
  useEffect(() => {
    if (!mobileMenuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('resize', handleResize, { passive: true });
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('resize', handleResize);
    };
  }, [mobileMenuOpen]);

  const handleLinkClick = (route: PageRoute, event: React.MouseEvent) => {
    event.preventDefault();
    setOpenDropdown(null);
    setMobileMenuOpen(false);
    onNavigate(route);
  };

  const handleEnquiryClick = () => {
    setOpenDropdown(null);
    setMobileMenuOpen(false);
    onInvestorEnquiry(
      'General Investor Relations',
      'Investor Enquiry — Prosperity Growth Partners Ltd.'
    );
  };

  const isAboutActive = ABOUT_MENU.includes(currentRoute);
  const isInvestmentsActive = INVESTMENTS_MENU.includes(currentRoute);

  return (
    <header
      data-scrolled={isScrolled ? 'true' : 'false'}
      className="site-header sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-line-subtle"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 h-16 lg:h-[76px] flex items-center justify-between gap-3 sm:gap-4 lg:gap-4 xl:gap-8">
        {/* Zone 1: Official Company Emblem & Brand Name */}
        <a
          href="/"
          onClick={(e) => handleLinkClick('/', e)}
          aria-label={`${COMPANY_IDENTITY.name} — Home`}
          className="inline-flex items-center gap-2.5 sm:gap-3 shrink-0 py-1 whitespace-nowrap"
        >
          <img
            src={COMPANY_ASSETS.emblem}
            alt=""
            aria-hidden="true"
            width={42}
            height={42}
            decoding="async"
            className="h-9 lg:h-10 xl:h-11 w-auto object-contain shrink-0"
          />
          <span className="flex flex-col leading-none">
            <span className="text-[15.5px] sm:text-[17px] lg:text-[17px] xl:text-[18px] font-bold tracking-[-0.015em] text-brand-red leading-[1.08]">
              Prosperity
            </span>
            <span className="text-[10.5px] sm:text-[11.5px] lg:text-[11.5px] xl:text-[12.5px] font-semibold tracking-[0.01em] text-brand-green leading-[1.15]">
              Growth Partners Ltd.
            </span>
          </span>
        </a>

        {/* Zone 2: Desktop Multi-Page Navigation */}
        <nav
          ref={navRef}
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-4 xl:gap-6 2xl:gap-7"
        >
          {/* About Dropdown */}
          <div className="relative">
            <button
              type="button"
              aria-expanded={openDropdown === 'about'}
              aria-haspopup="menu"
              onClick={() =>
                setOpenDropdown((prev) => (prev === 'about' ? null : 'about'))
              }
              className={`inline-flex items-center gap-1 py-1 text-[13px] xl:text-[14px] font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                isAboutActive
                  ? 'text-brand-green'
                  : 'text-ink-primary hover:text-brand-green'
              }`}
            >
              <span>About</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  openDropdown === 'about' ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {openDropdown === 'about' && (
              <div
                role="menu"
                className="absolute left-0 top-full mt-3 w-72 bg-white border border-line-subtle shadow-[0_12px_32px_rgba(18,61,44,0.08)] py-2 z-50"
              >
                {ABOUT_MENU.map((route) => {
                  const meta = ROUTE_CATALOG[route];
                  const active = currentRoute === route;
                  return (
                    <a
                      key={route}
                      role="menuitem"
                      href={route}
                      onClick={(e) => handleLinkClick(route, e)}
                      className={`block px-5 py-3 transition-colors ${
                        active
                          ? 'bg-canvas-secondary text-brand-green'
                          : 'hover:bg-canvas-secondary text-ink-primary'
                      }`}
                    >
                      <span className="block text-[14px] font-semibold">
                        {meta.label}
                      </span>
                      <span className="block mt-0.5 text-[12px] text-ink-secondary leading-[1.45]">
                        {meta.shortDescription}
                      </span>
                    </a>
                  );
                })}
              </div>
            )}
          </div>

          {/* Investments Dropdown */}
          <div className="relative">
            <button
              type="button"
              aria-expanded={openDropdown === 'investments'}
              aria-haspopup="menu"
              onClick={() =>
                setOpenDropdown((prev) =>
                  prev === 'investments' ? null : 'investments'
                )
              }
              className={`inline-flex items-center gap-1 py-1 text-[13px] xl:text-[14px] font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                isInvestmentsActive
                  ? 'text-brand-green'
                  : 'text-ink-primary hover:text-brand-green'
              }`}
            >
              <span>Investments</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  openDropdown === 'investments' ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {openDropdown === 'investments' && (
              <div
                role="menu"
                className="absolute left-0 top-full mt-3 w-72 bg-white border border-line-subtle shadow-[0_12px_32px_rgba(18,61,44,0.08)] py-2 z-50"
              >
                {INVESTMENTS_MENU.map((route) => {
                  const meta = ROUTE_CATALOG[route];
                  const active = currentRoute === route;
                  return (
                    <a
                      key={route}
                      role="menuitem"
                      href={route}
                      onClick={(e) => handleLinkClick(route, e)}
                      className={`block px-5 py-3 transition-colors ${
                        active
                          ? 'bg-canvas-secondary text-brand-green'
                          : 'hover:bg-canvas-secondary text-ink-primary'
                      }`}
                    >
                      <span className="block text-[14px] font-semibold">
                        {meta.label}
                      </span>
                      <span className="block mt-0.5 text-[12px] text-ink-secondary leading-[1.45]">
                        {meta.shortDescription}
                      </span>
                    </a>
                  );
                })}
              </div>
            )}
          </div>

          {/* Direct Top-Level Links */}
          {DIRECT_LINKS.map((item) => {
            const active = currentRoute === item.route;
            return (
              <a
                key={item.route}
                href={item.route}
                aria-current={active ? 'page' : undefined}
                onClick={(e) => handleLinkClick(item.route, e)}
                className={`relative py-1 text-[13px] xl:text-[14px] font-medium transition-colors duration-150 whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:bg-brand-green after:transition-all after:duration-200 ${
                  active
                    ? 'text-brand-green after:w-full'
                    : 'text-ink-primary hover:text-brand-green after:w-0 hover:after:w-full'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Primary Action & Mobile Menu Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleEnquiryClick}
            className="hidden sm:inline-flex items-center justify-center px-3.5 xl:px-5 py-2.5 text-[12.5px] xl:text-[13px] font-semibold tracking-[0.01em] text-white bg-brand-green hover:bg-brand-green-dark transition-colors duration-150 rounded-[2px] whitespace-nowrap shrink-0 cursor-pointer min-h-[40px]"
          >
            Investor Enquiries
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-ink-primary hover:text-brand-green border border-line-subtle rounded-[2px] transition-colors duration-150 cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Accessible Mobile & Tablet Navigation Drawer (All 10 Pages) */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          className="lg:hidden bg-white border-t border-line-subtle max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain shadow-[0_12px_32px_rgba(18,61,44,0.12)]"
        >
          <nav
            aria-label="Mobile navigation"
            className="max-w-[1280px] mx-auto px-4 sm:px-6 py-4 flex flex-col"
          >
            {MOBILE_ALL_LINKS.map((route) => {
              const meta = ROUTE_CATALOG[route];
              const active = currentRoute === route;
              return (
                <a
                  key={route}
                  href={route}
                  aria-current={active ? 'page' : undefined}
                  onClick={(e) => handleLinkClick(route, e)}
                  className={`py-3 border-b border-line-subtle/70 last:border-b-0 transition-colors ${
                    active
                      ? 'text-brand-green font-semibold'
                      : 'text-ink-primary hover:text-brand-green font-medium'
                  }`}
                >
                  <span className="block text-[15px]">{meta.label}</span>
                  <span className="block text-[12px] font-normal text-ink-secondary mt-0.5">
                    {meta.shortDescription}
                  </span>
                </a>
              );
            })}

            <div className="pt-4 pb-2">
              <button
                type="button"
                onClick={handleEnquiryClick}
                className="w-full py-3 px-5 text-[14px] font-semibold text-white bg-brand-green hover:bg-brand-green-dark transition-colors rounded-[2px] cursor-pointer"
              >
                Investor Enquiries
              </button>
            </div>
          </nav>
        </div>
      )}

      <ScrollProgressBar />
    </header>
  );
}
