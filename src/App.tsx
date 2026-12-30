import { useCallback, useEffect, useState } from 'react';
import { type ContactPrefill } from './components/Contact';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { LegalModal } from './components/LegalModal';
import { SplashCursor } from './components/SplashCursor';
import type { EnquiryType, LegalDocumentKey } from './data/company';
import { AboutPage } from './pages/AboutPage';
import { CareersPage } from './pages/CareersPage';
import { ContactPage } from './pages/ContactPage';
import { FundsPage } from './pages/FundsPage';
import { GovernancePage } from './pages/GovernancePage';
import { HomePage } from './pages/HomePage';
import { InvestmentStrategyPage } from './pages/InvestmentStrategyPage';
import { InvestorRelationsPage } from './pages/InvestorRelationsPage';
import { LeadershipPage } from './pages/LeadershipPage';
import { NewsInsightsPage } from './pages/NewsInsightsPage';
import { matchRoute, ROUTE_CATALOG, type PageRoute } from './utils/router';

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<PageRoute>(() =>
    matchRoute(window.location.pathname)
  );
  const [contactPrefill, setContactPrefill] = useState<ContactPrefill | null>(null);
  const [activeLegalDoc, setActiveLegalDoc] = useState<LegalDocumentKey | null>(null);

  // Sync browser back/forward history
  useEffect(() => {
    const handlePopState = () => {
      setCurrentRoute(matchRoute(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Sync document title, meta description, canonical link, and og:url per route
  useEffect(() => {
    const routeMeta = ROUTE_CATALOG[currentRoute];
    document.title = routeMeta.documentTitle;

    const descriptionMeta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (descriptionMeta) {
      descriptionMeta.setAttribute('content', routeMeta.metaDescription);
    }

    const ogTitle = document.querySelector<HTMLMetaElement>('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute('content', routeMeta.documentTitle);
    }

    const ogDesc = document.querySelector<HTMLMetaElement>('meta[property="og:description"]');
    if (ogDesc) {
      ogDesc.setAttribute('content', routeMeta.metaDescription);
    }

    const configuredSiteUrl = (import.meta.env.VITE_SITE_URL as string | undefined)?.trim();
    const baseOrigin = configuredSiteUrl ? configuredSiteUrl.replace(/\/+$/, '') : window.location.origin;
    const canonicalHref = currentRoute === '/' ? `${baseOrigin}/` : `${baseOrigin}${currentRoute}`;

    let canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalHref);

    let ogUrlMeta = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (!ogUrlMeta) {
      ogUrlMeta = document.createElement('meta');
      ogUrlMeta.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrlMeta);
    }
    ogUrlMeta.setAttribute('content', canonicalHref);
  }, [currentRoute]);

  const navigate = useCallback((route: PageRoute) => {
    if (window.location.pathname !== route) {
      window.history.pushState({}, '', route);
    }
    setCurrentRoute(route);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleInvestorAction = useCallback(
    (
      enquiryType: EnquiryType = 'General Investor Relations',
      defaultSubject = 'Investor Enquiry — Prosperity Growth Partners Ltd.'
    ) => {
      setContactPrefill({
        enquiryType,
        subject: defaultSubject,
        nonce: Date.now(),
      });
      navigate('/contact');
    },
    [navigate]
  );

  const renderPage = () => {
    switch (currentRoute) {
      case '/':
        return <HomePage onNavigate={navigate} onInvestorEnquiry={handleInvestorAction} />;
      case '/about':
        return <AboutPage onNavigate={navigate} />;
      case '/investment-strategy':
        return (
          <InvestmentStrategyPage
            onNavigate={navigate}
            onInvestorEnquiry={handleInvestorAction}
          />
        );
      case '/funds':
        return <FundsPage onNavigate={navigate} onInvestorEnquiry={handleInvestorAction} />;
      case '/leadership':
        return <LeadershipPage onNavigate={navigate} />;
      case '/governance':
        return <GovernancePage onNavigate={navigate} />;
      case '/investor-relations':
        return (
          <InvestorRelationsPage
            onNavigate={navigate}
            onSelectAction={handleInvestorAction}
            onOpenLegal={setActiveLegalDoc}
          />
        );
      case '/news-insights':
        return <NewsInsightsPage onNavigate={navigate} />;
      case '/careers':
        return <CareersPage onNavigate={navigate} />;
      case '/contact':
        return <ContactPage prefill={contactPrefill} onNavigate={navigate} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-ink-primary">
      <SplashCursor
        colors={['#10b981']}
        rainbow={false}
        colorSpeed={1}
        size={0.3}
        trail={0.32}
        intensity={0.78}
        force={0.75}
        swirl={2.2}
        momentum={0.75}
        shading={1}
        quality="high"
        clickSplash
        intro
        theme="light"
        opacity={0.4}
        zIndex={35}
        finePointerOnly
      />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-forest-deep focus:text-white focus:text-sm focus:font-semibold"
      >
        Skip to main content
      </a>

      <Header
        currentRoute={currentRoute}
        onNavigate={navigate}
        onInvestorEnquiry={handleInvestorAction}
      />

      <main id="main-content" className="flex-1">
        {renderPage()}
      </main>

      <Footer
        onNavigate={navigate}
        onSelectInvestorAction={handleInvestorAction}
        onOpenLegal={setActiveLegalDoc}
      />

      <LegalModal activeDoc={activeLegalDoc} onClose={() => setActiveLegalDoc(null)} />
    </div>
  );
}
