export type EnquiryType =
  | 'Request Financial Information'
  | 'Request Investor Deck'
  | 'Arrange a Briefing'
  | 'General Investor Relations'
  | 'Strategic Business & Partnership'
  | 'Governance & Regulatory Enquiry';

export type LegalDocumentKey = 'privacy' | 'terms' | 'disclaimer';

export type LeaderScope = 'pgp' | 'parent-group';

export type NewsCategory = 'Official Announcement' | 'Group Update' | 'Publication & Briefing';

export interface InvestmentArea {
  index: string;
  title: string;
  statusNote: string;
  description: string;
  criteria: string[];
}

export interface ProposedFundMetric {
  value: string;
  label: string;
  note?: string;
}

export interface RegulatoryMilestone {
  step: string;
  title: string;
  status: 'Completed' | 'Current Stage' | 'Pending Regulatory Review' | 'Post-Licensing';
  description: string;
}

export interface GovernancePrinciple {
  index: string;
  title: string;
  stageLabel: string;
  description: string;
}

export interface LeaderProfile {
  id: string;
  name: string;
  scope: LeaderScope;
  primaryRole: string;
  secondaryRole: string;
  qualifications: string;
  summary: string;
  focusAreas: string[];
  portraitSrc: string;
  portraitAlt: string;
  featuredOnHome?: boolean;
}

export interface InvestorAction {
  title: string;
  description: string;
  enquiryType: EnquiryType;
  defaultSubject: string;
  ctaLabel: string;
}

export interface InvestorFaqItem {
  question: string;
  answer: string;
}

export interface NewsItem {
  id: string;
  category: NewsCategory;
  dateLabel: string;
  title: string;
  excerpt: string;
  body: string[];
  sourceLabel: string;
  sourceUrl: string;
}

export interface LegalDocument {
  title: string;
  noticeStatus: string;
  paragraphs: string[];
}

export const COMPANY_ASSETS = {
  logoTrimmed: '/images/pgp-logo-trimmed.png',
  logoOriginal: '/images/pgp-logo.png',
  emblem: '/images/pgp-emblem.png',
  heroPhoto: '/src/assets/images/hero_kathmandu_architecture_1798610580947.jpg',
  overviewPhoto: '/src/assets/images/overview_executive_boardroom_1798610581754.jpg',
  landscapePhoto: '/src/assets/images/nepal_real_economy_landscape_1798610582342.jpg',
} as const;

export const COMPANY_IDENTITY = {
  name: 'Prosperity Growth Partners Ltd.',
  shortName: 'Prosperity Growth Partners',
  parentName: 'Prosperity Holdings Ltd.',
  parentUrl: 'https://www.prosperityholdings.com.np/',
  parentProfileUrl:
    'https://www.prosperityholdings.com.np/company/prosperity-growth-partners-ltd',
  parentLeadershipUrl: 'https://www.prosperityholdings.com.np/leadership',
  parentContactUrl: 'https://www.prosperityholdings.com.np/contact',
  parentNewsroomUrl: 'https://www.prosperityholdings.com.np/newsroom',
  parentCareersUrl: 'https://www.prosperityholdings.com.np/careers',
  tagline: 'Investing in Growth. Building Lasting Prosperity.',
  shortDescription:
    'A private equity and venture capital-focused company under Prosperity Holdings Ltd., dedicated to disciplined fund management, institutional governance, and long-term enterprise growth in Nepal.',
} as const;

export const GROUP_CONTACT = {
  sectionLabel: 'Prosperity Holdings Group Contact Details',
  designationNote:
    'Official parent-group investor relations contact details are listed below until dedicated Prosperity Growth Partners Ltd. office coordinates are formally published.',
  addressLine1: 'KMC-10, Krishna Tower, 4th Floor',
  addressLine2: 'New Baneshwor, Kathmandu, Nepal',
  fullAddress: 'Krishna Tower, New Baneshwor, Kathmandu, Nepal',
  phoneDisplay: '+977-9841116357',
  phoneHref: 'tel:+9779841116357',
  email: 'info@prosperityholdings.com.np',
  grievanceEmail: 'grievance@prosperityholdings.com.np',
  grievanceOfficer: 'Office of the COO & Company Secretary, Prosperity Holdings Ltd.',
} as const;

export const COMPANY_FACTS = [
  { label: 'Entity Name', value: 'Prosperity Growth Partners Ltd.' },
  { label: 'Parent Organization', value: 'Prosperity Holdings Ltd.' },
  { label: 'Sector Focus', value: 'Private Equity & Venture Capital' },
  { label: 'Group Positioning', value: 'Capital Market Leader (Prosperity Holdings Portfolio)' },
  { label: 'Regulatory Filing', value: 'SEBON Fund Manager Application Submitted' },
  { label: 'Published Stage', value: 'Awaiting Letter of Intent (LOI)' },
  { label: 'Jurisdiction', value: 'Nepal' },
] as const;

export const INVESTMENT_AREAS: InvestmentArea[] = [
  {
    index: '01',
    title: 'Private Equity',
    statusNote: 'Intended Investment Mandate · Subject to SEBON Licensing',
    description:
      'Intended deployment of structured private equity capital into established Nepalese enterprises with sound operating fundamentals, transparent financials, and clear pathways to institutional scale.',
    criteria: [
      'Proven commercial demand within Nepal’s productive economy',
      'Auditable financial records and readiness for board-level governance',
      'Identifiable expansion, operational modernization, or capital-markets pathways',
    ],
  },
  {
    index: '02',
    title: 'Venture Capital',
    statusNote: 'Intended Investment Mandate · Subject to SEBON Licensing',
    description:
      'Intended early- and growth-stage capital support for scalable businesses advancing productive capabilities, modern enterprise services, and real-economy value creation in Nepal.',
    criteria: [
      'Committed founding leadership with domain execution capability',
      'Defensible business models addressing structural domestic or regional needs',
      'Disciplined unit economics and milestone-linked capital deployment',
    ],
  },
  {
    index: '03',
    title: 'Proposed Fund Management',
    statusNote: 'Application Submitted · Awaiting SEBON Letter of Intent',
    description:
      'Establishing a dedicated, SEBON-aligned fund-management platform structured to manage pooled capital from institutional and qualified investors under formal fiduciary oversight once licensed.',
    criteria: [
      'Alignment with SEBON Specialized Investment Fund regulatory standards',
      'Segregated fund accounting, independent oversight, and periodic reporting',
      'Institutional alignment between fund managers and eligible investors',
    ],
  },
  {
    index: '04',
    title: 'Strategic Business Growth',
    statusNote: 'Active Group Alignment & Governance Preparation',
    description:
      'Anchoring Prosperity Holdings Ltd.’s private equity and venture strategy through board-level governance standards, financial discipline, and capital-markets readiness for long-term enterprise resilience.',
    criteria: [
      'Strengthening corporate governance, compliance, and financial reporting controls',
      'Strategic guidance on capital structuring and public-offering (IPO/FPO) readiness',
      'Access to the Prosperity Holdings group’s multi-sector network across Nepal',
    ],
  },
];

export const PROPOSED_FUND = {
  heading: 'Proposed Prosperity Growth Fund I',
  subtitle:
    'A proposed private equity and venture capital vehicle designed to channel patient institutional capital into high-potential Nepalese enterprises, subject to regulatory approval by the Securities Board of Nepal (SEBON).',
  nameVerificationNote:
    'Note on published fund nomenclature: The parent company profile currently prints “Prosperity Growth Fund to I”. Final legal fund naming is subject to formal verification and SEBON registration prior to launch.',
  metrics: [
    {
      value: 'NPR 2 Arba',
      label: 'Targeted Fund Size',
      note: 'Proposed target corpus; not yet raised or under active management',
    },
    {
      value: 'NPR 2 Billion',
      label: 'Equivalent Monetary Value',
      note: 'Standard international denomination of the proposed target size',
    },
    {
      value: 'Private Equity & Venture Capital',
      label: 'Investment Focus',
      note: 'Intended allocation mandate across growth-oriented Nepalese enterprises',
    },
    {
      value: 'SEBON Application Submitted',
      label: 'Regulatory Status',
      note: 'Fund Manager licence application filed with the Securities Board of Nepal',
    },
    {
      value: 'Awaiting Letter of Intent',
      label: 'Published Application Stage',
      note: 'Subject to regulatory review; licence has not yet been granted',
    },
  ] as ProposedFundMetric[],
  regulatoryRoadmap: [
    {
      step: 'Stage 01',
      title: 'SEBON Application Submitted',
      status: 'Completed',
      description:
        'Application submitted to the Securities Board of Nepal (SEBON) for the Fund Manager licence under the Specialized Investment Fund framework.',
    },
    {
      step: 'Stage 02',
      title: 'Awaiting Letter of Intent (LOI)',
      status: 'Current Stage',
      description:
        'Published current regulatory stage. Application remains under regulatory review; no Letter of Intent or licence has been issued yet.',
    },
    {
      step: 'Stage 03',
      title: 'Fund Manager Licensing & Infrastructure Verification',
      status: 'Pending Regulatory Review',
      description:
        'Fulfilment of all SEBON Letter of Intent conditions, institutional governance checks, and formal Fund Manager licensing approval.',
    },
    {
      step: 'Stage 04',
      title: 'Fund Registration & Eligible Investor Offerings',
      status: 'Post-Licensing',
      description:
        'Formal registration of the proposed fund vehicle and subsequent capital commitments strictly from eligible investors in accordance with SEBON regulations.',
    },
  ] as RegulatoryMilestone[],
  regulatoryDisclosure:
    'Important Regulatory Notice: Prosperity Growth Fund I is a proposed fund only. Prosperity Growth Partners Ltd. has submitted its Fund Manager licence application to the Securities Board of Nepal (SEBON) and is currently awaiting the Letter of Intent (LOI). The company has not yet received a SEBON Fund Manager licence, has not commenced fund operations, does not currently manage NPR 2 billion in committed capital, and makes no guarantee of capital commitments or investment returns.',
} as const;

export const GOVERNANCE_PRINCIPLES: GovernancePrinciple[] = [
  {
    index: '01',
    title: 'Investment Opportunity Evaluation',
    stageLabel: 'Intended Principle',
    description:
      'Disciplined identification and screening of businesses across Nepal’s real economy based on commercial durability, management integrity, market demand, and sustainable growth potential.',
  },
  {
    index: '02',
    title: 'Structured Investment Decision-Making',
    stageLabel: 'Planned Protocol',
    description:
      'Planned multi-stage due diligence and formal investment committee review designed to ensure capital allocation decisions rest on documented financial, legal, and strategic analysis.',
  },
  {
    index: '03',
    title: 'Risk Assessment',
    stageLabel: 'Intended Framework',
    description:
      'Structured evaluation of commercial, operational, financial, liquidity, and regulatory risks prior to investment commitment and throughout the intended holding period.',
  },
  {
    index: '04',
    title: 'Institutional Governance',
    stageLabel: 'Group Standard',
    description:
      'Clear separation of oversight and execution, transparent stakeholder reporting, conflict-of-interest safeguards, and ethical governance aligned with Prosperity Holdings Ltd.',
  },
  {
    index: '05',
    title: 'Regulatory Compliance Preparation',
    stageLabel: 'Active Preparation',
    description:
      'Ongoing preparation of fund documentation, internal controls, reporting policies, and compliance systems aligned with Securities Board of Nepal (SEBON) Specialized Investment Fund regulations.',
  },
  {
    index: '06',
    title: 'Experienced Fund-Management Professionals',
    stageLabel: 'Leadership Foundation',
    description:
      'Guided by seasoned banking, capital-markets, public-offering, financial, and legal governance leaders bringing decades of institutional experience across Nepal.',
  },
];

export const VERIFIED_LEADERS: LeaderProfile[] = [
  {
    id: 'kamal-prasad-nepal',
    name: 'Mr. Kamal Prasad Nepal',
    scope: 'pgp',
    primaryRole: 'Executive Chairman, Prosperity Growth Partners Ltd.',
    secondaryRole: 'Director, Prosperity Holdings Ltd.',
    qualifications: 'MBA',
    summary:
      'Brings over 28 years of experience across Nepal’s banking and capital markets sectors, with deep specialization in public offerings including IPOs and FPOs. Also serves in board leadership roles at Deprosc Lagubitta Bittiya Sanstha Ltd., Shreenagar Agritech Industries Ltd., and Kisan Agrobase Industries Ltd.',
    focusAreas: ['Capital Markets', 'Banking', 'IPO & FPO Advisory'],
    portraitSrc: '/images/leader-kamal-prasad-nepal.jpg',
    portraitAlt:
      'Official portrait of Mr. Kamal Prasad Nepal, Executive Chairman of Prosperity Growth Partners Ltd.',
    featuredOnHome: true,
  },
  {
    id: 'gudakhar-sapkota',
    name: 'Mr. Gudakhar Sapkota',
    scope: 'pgp',
    primaryRole: 'Director, Prosperity Growth Partners Ltd.',
    secondaryRole: 'Director, Prosperity Holdings Ltd.',
    qualifications: 'MBA · MA · BL',
    summary:
      'Senior business executive and director with broad governance experience spanning real estate, hydropower, and investment ventures. Serves as Chairman of Goodwill Real Estate and Director of Comfort Goodwill Developers and Aviyan Power (100 MW).',
    focusAreas: ['Real Estate', 'Energy & Hydropower', 'Enterprise Investment'],
    portraitSrc: '/images/leader-gudakhar-sapkota.jpg',
    portraitAlt:
      'Official portrait of Mr. Gudakhar Sapkota, Director of Prosperity Growth Partners Ltd.',
    featuredOnHome: true,
  },
  {
    id: 'chandramani-niroula',
    name: 'Mr. Chandramani Niroula',
    scope: 'pgp',
    primaryRole: 'Director, Prosperity Growth Partners Ltd.',
    secondaryRole: 'Chief Operating Officer & Company Secretary, Prosperity Holdings Ltd.',
    qualifications: 'FCCA · MBS · LLB',
    summary:
      'Brings over 12 years of cross-sector leadership experience covering corporate administration, financial oversight, project management, corporate governance, and legal and regulatory compliance across the Prosperity Holdings group.',
    focusAreas: ['Corporate Governance', 'Financial Management', 'Legal Compliance'],
    portraitSrc: '/images/leader-chandramani-niroula.jpg',
    portraitAlt:
      'Official portrait of Mr. Chandramani Niroula, Director of Prosperity Growth Partners Ltd.',
    featuredOnHome: true,
  },
  {
    id: 'rajendra-ghimire',
    name: 'Dr. Rajendra Ghimire',
    scope: 'parent-group',
    primaryRole: 'Chairman, Prosperity Holdings Ltd. (Parent Group)',
    secondaryRole: 'Parent-Group Strategic Governance & Legal Oversight',
    qualifications: 'Ph.D. (Law) · MCL · MA (Development Studies) · Advocate, Supreme Court',
    summary:
      'Chairs the parent holding company, Prosperity Holdings Ltd., bringing over 28 years of distinguished legal, institutional, and governance experience, including service as Chief Attorney of Gandaki Province. Guides group-wide governance, legal structuring, and long-term investor strategy.',
    focusAreas: ['Governance', 'Legal Structuring', 'Investor Strategy'],
    portraitSrc: '/images/leader-rajendra-ghimire.jpg',
    portraitAlt:
      'Official portrait of Dr. Rajendra Ghimire, Chairman of Prosperity Holdings Ltd.',
    featuredOnHome: true,
  },
  {
    id: 'suman-neupane',
    name: 'Mr. Suman Neupane',
    scope: 'parent-group',
    primaryRole: 'Managing Director, Prosperity Holdings Ltd.',
    secondaryRole: 'Parent-Group Executive & Portfolio Oversight',
    qualifications: 'PhD Scholar · FCCA · MBS · LLB',
    summary:
      'Brings over 15 years of executive and investment experience across Nepal’s corporate sector, including prior tenure as Chief Executive Officer of Sopan Pharmaceuticals Limited, overseeing multi-sector group investment strategy and private equity alignment.',
    focusAreas: ['Private Equity / Venture Capital', 'Investment', 'Corporate Leadership'],
    portraitSrc: '/images/leader-suman-neupane.jpg',
    portraitAlt:
      'Official portrait of Mr. Suman Neupane, Managing Director of Prosperity Holdings Ltd.',
  },
  {
    id: 'kapil-neupane',
    name: 'Mr. Kapil Neupane',
    scope: 'parent-group',
    primaryRole: 'Chief Investment Officer (CIO), Prosperity Holdings Ltd.',
    secondaryRole: 'Parent-Group Investment Evaluation & Risk Oversight',
    qualifications: 'FCCA · CAANZ · MBS · LLB',
    summary:
      'Brings over 12 years of cross-sector investment experience across Nepal and Australia, evaluating enterprise opportunities across financial discipline, risk management, and portfolio construction.',
    focusAreas: ['Investment Strategy', 'Investment Evaluation', 'Risk & Portfolio Management'],
    portraitSrc: '/images/leader-kapil-neupane.png',
    portraitAlt:
      'Official portrait of Mr. Kapil Neupane, Chief Investment Officer of Prosperity Holdings Ltd.',
  },
  {
    id: 'shyam-thapa',
    name: 'Mr. Shyam Thapa',
    scope: 'parent-group',
    primaryRole: 'Chief Financial Officer (CFO), Prosperity Holdings Ltd.',
    secondaryRole: 'Parent-Group Financial Reporting & Due Diligence',
    qualifications: 'CA · MBS',
    summary:
      'Chartered Accountant with over 8 years of experience across financial due diligence, statutory and internal audit, financial reporting, risk assessment, and advisory supporting PE/VC evaluation.',
    focusAreas: ['Investment Evaluation', 'Risk Assessment', 'Financial Due Diligence'],
    portraitSrc: '/images/leader-shyam-thapa.jpg',
    portraitAlt:
      'Official portrait of Mr. Shyam Thapa, Chief Financial Officer of Prosperity Holdings Ltd.',
  },
];

export const INVESTOR_ACTIONS: InvestorAction[] = [
  {
    title: 'Request Financial Information',
    description:
      'Company-level financial disclosures, capital structure details, and audited statements where applicable, shared strictly with verified eligible investors under confidentiality.',
    enquiryType: 'Request Financial Information',
    defaultSubject: 'Request for Confidential Financial Information — Prosperity Growth Partners Ltd.',
    ctaLabel: 'Request Financials',
  },
  {
    title: 'Request Investor Deck',
    description:
      'Obtain the institutional overview covering Prosperity Growth Partners Ltd.’s private equity strategy, governance structure, and proposed fund framework.',
    enquiryType: 'Request Investor Deck',
    defaultSubject: 'Request for Institutional Investor Deck — Prosperity Growth Partners Ltd.',
    ctaLabel: 'Request Deck',
  },
  {
    title: 'Arrange a Briefing',
    description:
      'Schedule a direct discussion with our leadership and parent-group investor relations team in Kathmandu or via video conference.',
    enquiryType: 'Arrange a Briefing',
    defaultSubject: 'Briefing Request — Prosperity Growth Partners Ltd.',
    ctaLabel: 'Arrange Briefing',
  },
  {
    title: 'Contact Investor Relations',
    description:
      'Submit regulatory, governance, or partnership enquiries directly to the Prosperity Holdings group investor relations desk.',
    enquiryType: 'General Investor Relations',
    defaultSubject: 'Investor Relations Enquiry — Prosperity Growth Partners Ltd.',
    ctaLabel: 'Contact IR Team',
  },
];

export const INVESTOR_FAQS: InvestorFaqItem[] = [
  {
    question: 'Has Prosperity Growth Partners Ltd. received its SEBON Fund Manager licence?',
    answer:
      'No. As published on the Prosperity Holdings Ltd. official profile, Prosperity Growth Partners Ltd. has submitted its Fund Manager licence application to the Securities Board of Nepal (SEBON) and is currently awaiting the Letter of Intent (LOI). Regulated fund-management operations will commence only after formal SEBON licensing.',
  },
  {
    question: 'Is Proposed Prosperity Growth Fund I currently open for capital commitments?',
    answer:
      'No. Proposed Prosperity Growth Fund I (with a targeted fund size of NPR 2 Arba / NPR 2 Billion) is a proposed investment vehicle and has not launched or begun managing committed capital. Nothing on this website constitutes a public offer or solicitation of securities.',
  },
  {
    question: 'How can eligible institutional investors access financial details or the investor deck?',
    answer:
      'Per-company financials, ownership details, and internal projections are not publicly published. Qualified and institutional investors may submit a confidential request through our Investor Relations or Contact pages; materials are shared selectively subject to eligibility verification, confidentiality undertakings, and company approval.',
  },
  {
    question: 'What is the relationship between Prosperity Growth Partners Ltd. and Prosperity Holdings Ltd.?',
    answer:
      'Prosperity Growth Partners Ltd. is a private equity and venture capital-focused portfolio company under Prosperity Holdings Ltd., anchoring the parent group’s private equity and venture strategy while utilizing group governance standards and shared investor relations infrastructure.',
  },
];

export const NEWS_ITEMS: NewsItem[] = [
  {
    id: 'sebon-licensing-milestone',
    category: 'Official Announcement',
    dateLabel: '2026 · Published via Prosperity Holdings Newsroom',
    title: 'Prosperity Growth Partners Advances SEBON Fund-Manager Licensing',
    excerpt:
      'Capital-markets milestone marking the submission of Prosperity Growth Partners Ltd.’s Fund Manager licence application with the Securities Board of Nepal (SEBON).',
    body: [
      'Prosperity Holdings Ltd. published an official capital-markets milestone noting that Prosperity Growth Partners Ltd. has submitted its Fund Manager licence application to the Securities Board of Nepal (SEBON) and is awaiting the Letter of Intent (LOI).',
      'Positioned to anchor the group’s private equity and venture capital strategy, Prosperity Growth Partners Ltd. is preparing its institutional governance, compliance controls, and proposed NPR 2 Arba (NPR 2 Billion) fund structure in alignment with SEBON Specialized Investment Fund regulations.',
      'Further regulatory milestones will be communicated transparently through official company channels upon formal confirmation.',
    ],
    sourceLabel: 'Prosperity Holdings Newsroom',
    sourceUrl: 'https://www.prosperityholdings.com.np/newsroom',
  },
  {
    id: 'group-corporate-platform',
    category: 'Official Announcement',
    dateLabel: '2026 · Parent Group Announcement',
    title: 'Prosperity Holdings Launches Its Institutional Corporate Platform',
    excerpt:
      'Parent holding and asset-management group Prosperity Holdings Ltd. formalizes its multi-sector investment positioning across Nepal’s real economy.',
    body: [
      'Prosperity Holdings Ltd. formally introduced its corporate platform outlining its strategy of deploying collective capital across productive sectors in Nepal—spanning manufacturing, energy, agro-processing, hospitality, technology, and capital markets.',
      'Within this holding architecture, Prosperity Growth Partners Ltd. serves as the dedicated private equity and venture capital vehicle supported by experienced banking, legal, and capital-markets professionals.',
    ],
    sourceLabel: 'Prosperity Holdings Newsroom',
    sourceUrl: 'https://www.prosperityholdings.com.np/newsroom',
  },
  {
    id: 'building-fund-management-platform',
    category: 'Group Update',
    dateLabel: '2026 · Group Perspective',
    title: 'Building an Institutional Fund-Management Platform for Nepal',
    excerpt:
      'How disciplined governance, structured due diligence, and patient pooled capital aim to bridge enterprise growth financing gaps in Nepal.',
    body: [
      'Nepal’s emerging enterprises frequently outgrow traditional collateral-based bank credit before achieving the scale needed for public capital markets. Institutional private equity and venture capital frameworks offer patient risk capital paired with governance stewardship.',
      'Prosperity Growth Partners Ltd. is structuring its intended investment evaluation, risk assessment, and compliance procedures to support durable enterprises from growth-stage execution through long-term capital-markets readiness, subject to SEBON licensing.',
    ],
    sourceLabel: 'Prosperity Holdings Newsroom',
    sourceUrl: 'https://www.prosperityholdings.com.np/newsroom',
  },
  {
    id: 'investor-briefing-2026',
    category: 'Publication & Briefing',
    dateLabel: '2026 · Qualified Investors',
    title: 'Private Institutional Briefings & Corporate Business Profile',
    excerpt:
      'Private briefings and the group Corporate Business Profile are available on request to qualified institutional investors subject to confidentiality.',
    body: [
      'Prosperity Holdings Ltd. and Prosperity Growth Partners Ltd. host private investor briefings for qualified domestic and institutional investors interested in understanding the group’s governance standards, sector focus, and proposed fund framework.',
      'Requests for the Corporate Business Profile or a leadership briefing may be submitted via our Investor Relations page and are reviewed under strict confidentiality.',
    ],
    sourceLabel: 'Investor Relations',
    sourceUrl: 'https://www.prosperityholdings.com.np/contact',
  },
];

export const CAREERS_INFO = {
  currentOpeningStatus: 'No Open Positions Currently Listed',
  currentOpeningDetail:
    'Neither Prosperity Growth Partners Ltd. nor the Prosperity Holdings Ltd. group currently lists active public vacancies. However, experienced capital-markets, finance, legal-compliance, and investment professionals—as well as high-potential graduates—are welcome to register interest through the group Talent Pool.',
  careersEmail: 'careers@prosperityholdings.com.np',
  officeLocation: 'KMC-10, Krishna Tower, New Baneshwor, Kathmandu, Nepal',
  values: [
    {
      title: 'Integrity & Fiduciary Discipline',
      description:
        'Unwavering ethical standards, regulatory respect, and transparent accountability in every institutional decision.',
    },
    {
      title: 'Analytical Ownership',
      description:
        'Rigorous research, independent judgment, and personal accountability from due diligence through governance support.',
    },
    {
      title: 'Multi-Sector Institutional Exposure',
      description:
        'Opportunity to work alongside seasoned banking, legal, engineering, and investment leaders across the Prosperity Holdings group.',
    },
    {
      title: 'Long-Term National Impact',
      description:
        'Contributing to responsible capital formation that builds enduring Nepalese enterprises and formal employment.',
    },
  ],
  pathways: [
    {
      title: 'Experienced Professionals (Talent Pool)',
      detail:
        'Investment analysis, financial due diligence, SEBON regulatory compliance, fund accounting, and investor relations professionals interested in future roles as licensing progresses.',
    },
    {
      title: 'Group Graduate Program',
      detail:
        'A structured Prosperity Holdings group pathway for high-potential graduates entering investment research, corporate finance, and operational governance.',
    },
    {
      title: 'Hands-On Internships',
      detail:
        'Supervised academic and early-career internships providing practical exposure to capital-markets research, diligence preparation, and portfolio support.',
    },
  ],
} as const;

export const ENQUIRY_TYPES: EnquiryType[] = [
  'Request Financial Information',
  'Request Investor Deck',
  'Arrange a Briefing',
  'General Investor Relations',
  'Strategic Business & Partnership',
  'Governance & Regulatory Enquiry',
];

export const LEGAL_DOCUMENTS: Record<LegalDocumentKey, LegalDocument> = {
  privacy: {
    title: 'Privacy Notice',
    noticeStatus: 'Informational Summary · Formal Policy Subject to Corporate Publication',
    paragraphs: [
      'Prosperity Growth Partners Ltd. respects the confidentiality of institutional investors, business owners, candidates, and stakeholders who communicate with the company or the Prosperity Holdings Ltd. group.',
      'This corporate website does not use third-party advertising trackers or sell visitor data. Information entered in the Contact or Careers Talent Pool forms is used solely to prepare your enquiry for direct communication with the Prosperity Holdings group team (info@prosperityholdings.com.np or careers@prosperityholdings.com.np).',
      'A full, counsel-approved Privacy Policy specific to Prosperity Growth Partners Ltd. will be published in accordance with applicable laws of Nepal prior to the commencement of regulated fund-management operations.',
    ],
  },
  terms: {
    title: 'Terms of Use',
    noticeStatus: 'Informational Summary · Formal Terms Subject to Corporate Publication',
    paragraphs: [
      'This website is provided solely for general corporate information regarding Prosperity Growth Partners Ltd., a company under Prosperity Holdings Ltd. in Nepal.',
      'Content published on this site is intended for informational purposes only and does not create any fiduciary, advisory, or client relationship. Access to confidential financial materials or investor briefings is subject to investor eligibility verification, confidentiality undertakings, and written approval by the company.',
      'All company trademarks, logos, and editorial content remain the property of Prosperity Growth Partners Ltd. and Prosperity Holdings Ltd. Unauthorized reproduction or commercial redistribution is prohibited.',
    ],
  },
  disclaimer: {
    title: 'Regulatory & Investment Disclaimer',
    noticeStatus: 'Mandatory Pre-Licensing Disclosure',
    paragraphs: [
      'Prosperity Growth Partners Ltd. has submitted an application to the Securities Board of Nepal (SEBON) for a Fund Manager licence and is currently awaiting the Letter of Intent (LOI). The company has not yet received a SEBON Fund Manager licence and does not currently operate or manage a licensed private equity or venture capital fund.',
      'References to “Prosperity Growth Fund I” (referenced on the parent company profile as “Prosperity Growth Fund to I”) and the targeted fund size of NPR 2 Arba (NPR 2 Billion) describe a proposed fund only. No capital commitments are being solicited through this website, and the company does not currently manage NPR 2 billion.',
      'Nothing on this website constitutes an offer to sell, a solicitation of an offer to buy any security or fund unit, investment advice, or a guarantee of investment returns. Private equity and venture capital investments involve substantial risk, including potential loss of principal.',
      'Selected architectural and landscape photographs on this website are illustrative of Nepal’s institutional and economic environment and are not presented as photographs of actual Prosperity Growth Partners Ltd. offices or staff, except where expressly identified in the Leadership section.',
    ],
  },
};
