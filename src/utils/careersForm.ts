import { CAREERS_INFO } from '../data/company';

export type CareerInterestArea =
  | 'Investment / Analysis'
  | 'Finance & Compliance'
  | 'Investor Relations'
  | 'Operations'
  | 'Internship / Graduate';

export const CAREER_INTEREST_AREAS: CareerInterestArea[] = [
  'Investment / Analysis',
  'Finance & Compliance',
  'Investor Relations',
  'Operations',
  'Internship / Graduate',
];

export interface CareersFormValues {
  fullName: string;
  email: string;
  areaOfInterest: CareerInterestArea;
  profileUrl: string;
  about: string;
}

export type CareersFormErrors = Partial<Record<keyof CareersFormValues, string>>;

export const INITIAL_CAREERS_VALUES: CareersFormValues = {
  fullName: '',
  email: '',
  areaOfInterest: 'Investment / Analysis',
  profileUrl: '',
  about: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateCareersForm(values: CareersFormValues): {
  isValid: boolean;
  errors: CareersFormErrors;
} {
  const errors: CareersFormErrors = {};
  const fullName = values.fullName.trim();
  const email = values.email.trim();
  const about = values.about.trim();
  const profileUrl = values.profileUrl.trim();

  if (!fullName || fullName.length < 2) {
    errors.fullName = 'Please enter your full name.';
  }

  if (!email) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!CAREER_INTEREST_AREAS.includes(values.areaOfInterest)) {
    errors.areaOfInterest = 'Please select an area of interest.';
  }

  if (profileUrl && !/^https?:\/\/.+/i.test(profileUrl)) {
    errors.profileUrl = 'Please enter a full URL beginning with https:// or http://.';
  }

  if (!about || about.length < 20) {
    errors.about = 'Please share a brief summary of your background (at least 20 characters).';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function formatCareersSummary(values: CareersFormValues): string {
  return [
    'Prosperity Growth Partners Ltd. — Talent Pool Expression of Interest',
    '--------------------------------------------------------------------',
    `Full Name: ${values.fullName.trim()}`,
    `Email Address: ${values.email.trim()}`,
    `Area of Interest: ${values.areaOfInterest}`,
    `LinkedIn / Portfolio URL: ${values.profileUrl.trim() || 'Not provided'}`,
    '',
    'Professional Summary:',
    values.about.trim(),
  ].join('\n');
}

export function buildCareersMailtoUrl(
  values: CareersFormValues,
  recipientEmail: string = CAREERS_INFO.careersEmail
): string {
  const subject = `[Talent Pool: ${values.areaOfInterest}] ${values.fullName.trim()} — Prosperity Growth Partners Ltd.`;
  const body = formatCareersSummary(values);
  const params = new URLSearchParams({ subject, body });
  return `mailto:${recipientEmail}?${params.toString().replace(/\+/g, '%20')}`;
}
