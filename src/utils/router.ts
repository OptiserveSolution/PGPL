export type PageRoute =
  | '/'
  | '/about'
  | '/investment-strategy'
  | '/funds'
  | '/leadership'
  | '/governance'
  | '/investor-relations'
  | '/news-insights'
  | '/careers'
  | '/contact';

export interface RouteMeta {
  path: PageRoute;
  label: string;
  shortDescription: string;
  documentTitle: string;
  metaDescription: string;
  navGroup: 'home' | 'about' | 'investments' | 'investor-relations' | 'news-insights' | 'careers' | 'contact';
}

export const ROUTE_CATALOG: Record<PageRoute, RouteMeta> = {
  '/': {
    path: '/',
    label: 'Home',
    shortDescription: 'Corporate introduction and investment highlights',
    documentTitle: 'Prosperity Growth Partners Ltd. | Private Equity & Venture Capital in Nepal',
    metaDescription:
      'Prosperity Growth Partners Ltd. is a private equity and venture capital-focused company under Prosperity Holdings Ltd., committed to institutional governance and long-term enterprise growth in Nepal.',
    navGroup: 'home',
  },
  '/about': {
    path: '/about',
    label: 'About Us',
    shortDescription: 'Company profile, purpose and group affiliation',
    documentTitle: 'About Us | Prosperity Growth Partners Ltd.',
    metaDescription:
      'Learn about Prosperity Growth Partners Ltd., its investment purpose, and its affiliation with Prosperity Holdings Ltd. in Nepal.',
    navGroup: 'about',
  },
  '/investment-strategy': {
    path: '/investment-strategy',
    label: 'Investment Strategy',
    shortDescription: 'Private equity, venture capital and investment approach',
    documentTitle: 'Investment Strategy | Prosperity Growth Partners Ltd.',
    metaDescription:
      'Explore Prosperity Growth Partners Ltd.’s private equity, venture capital, proposed fund management, and strategic enterprise growth approach in Nepal.',
    navGroup: 'investments',
  },
  '/funds': {
    path: '/funds',
    label: 'Our Funds',
    shortDescription: 'Proposed fund and regulatory status',
    documentTitle: 'Our Funds | Prosperity Growth Partners Ltd.',
    metaDescription:
      'Overview of Proposed Prosperity Growth Fund I (targeted NPR 2 Arba / NPR 2 Billion) and SEBON Fund Manager licence application status.',
    navGroup: 'investments',
  },
  '/leadership': {
    path: '/leadership',
    label: 'Leadership',
    shortDescription: 'Board of directors and management team',
    documentTitle: 'Leadership | Prosperity Growth Partners Ltd.',
    metaDescription:
      'Meet the verified Board of Directors, Executive Chairman, and Prosperity Holdings parent-group leadership guiding Prosperity Growth Partners Ltd.',
    navGroup: 'about',
  },
  '/governance': {
    path: '/governance',
    label: 'Corporate Governance',
    shortDescription: 'Governance, compliance and risk management',
    documentTitle: 'Corporate Governance | Prosperity Growth Partners Ltd.',
    metaDescription:
      'Review Prosperity Growth Partners Ltd.’s governance standards, SEBON regulatory compliance preparation, risk management principles, and grievance channel.',
    navGroup: 'about',
  },
  '/investor-relations': {
    path: '/investor-relations',
    label: 'Investor Relations',
    shortDescription: 'Financial information, disclosures and investor enquiries',
    documentTitle: 'Investor Relations | Prosperity Growth Partners Ltd.',
    metaDescription:
      'Confidential financial information requests, investor briefings, regulatory disclosures, and FAQs for institutional and qualified investors.',
    navGroup: 'investor-relations',
  },
  '/news-insights': {
    path: '/news-insights',
    label: 'News & Insights',
    shortDescription: 'Company announcements and industry insights',
    documentTitle: 'News & Insights | Prosperity Growth Partners Ltd.',
    metaDescription:
      'Official announcements, capital-markets milestones, and group publications from Prosperity Growth Partners Ltd. and Prosperity Holdings Ltd.',
    navGroup: 'news-insights',
  },
  '/careers': {
    path: '/careers',
    label: 'Careers',
    shortDescription: 'Verified career opportunities',
    documentTitle: 'Careers | Prosperity Growth Partners Ltd.',
    metaDescription:
      'Verified career openings, graduate pathways, and talent pool registration across Prosperity Growth Partners Ltd. and Prosperity Holdings Ltd.',
    navGroup: 'careers',
  },
  '/contact': {
    path: '/contact',
    label: 'Contact Us',
    shortDescription: 'Office information and business enquiries',
    documentTitle: 'Contact Us | Prosperity Growth Partners Ltd.',
    metaDescription:
      'Contact Prosperity Growth Partners Ltd. via the Prosperity Holdings Ltd. group office in New Baneshwor, Kathmandu, Nepal.',
    navGroup: 'contact',
  },
};

export const ALL_ROUTES: PageRoute[] = Object.keys(ROUTE_CATALOG) as PageRoute[];

export function normalizePath(rawPath: string): string {
  const withoutQueryOrHash = rawPath.split(/[?#]/)[0] || '/';
  if (withoutQueryOrHash === '/' || withoutQueryOrHash === '') {
    return '/';
  }
  const trimmed = withoutQueryOrHash.replace(/\/+$/, '');
  return trimmed.startsWith('/') ? trimmed.toLowerCase() : `/${trimmed.toLowerCase()}`;
}

export function matchRoute(rawPath: string): PageRoute {
  const normalized = normalizePath(rawPath);
  if (normalized in ROUTE_CATALOG) {
    return normalized as PageRoute;
  }
  return '/';
}
