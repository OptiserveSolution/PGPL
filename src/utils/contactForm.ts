import { ENQUIRY_TYPES, GROUP_CONTACT, type EnquiryType } from '../data/company';

export interface ContactFormValues {
  fullName: string;
  email: string;
  organization: string;
  enquiryType: EnquiryType;
  subject: string;
  message: string;
}

export type ContactFormErrors = Partial<Record<keyof ContactFormValues, string>>;

export interface ContactValidationResult {
  isValid: boolean;
  errors: ContactFormErrors;
}

export interface SubmissionOutcome {
  mode: 'endpoint-submitted' | 'email-handoff' | 'endpoint-error';
  mailtoUrl: string;
  plainTextSummary: string;
  errorMessage?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const INITIAL_CONTACT_VALUES: ContactFormValues = {
  fullName: '',
  email: '',
  organization: '',
  enquiryType: 'General Investor Relations',
  subject: '',
  message: '',
};

export function validateContactForm(values: ContactFormValues): ContactValidationResult {
  const errors: ContactFormErrors = {};

  const fullName = values.fullName.trim();
  const email = values.email.trim();
  const subject = values.subject.trim();
  const message = values.message.trim();

  if (!fullName) {
    errors.fullName = 'Please enter your full name.';
  } else if (fullName.length < 2) {
    errors.fullName = 'Full name must be at least 2 characters.';
  }

  if (!email) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!ENQUIRY_TYPES.includes(values.enquiryType)) {
    errors.enquiryType = 'Please select a valid enquiry type.';
  }

  if (!subject) {
    errors.subject = 'Please provide a concise subject for your enquiry.';
  } else if (subject.length < 4) {
    errors.subject = 'Subject must be at least 4 characters.';
  }

  if (!message) {
    errors.message = 'Please enter your enquiry details.';
  } else if (message.length < 15) {
    errors.message = 'Please provide at least 15 characters so our team can respond appropriately.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function formatEnquirySummary(values: ContactFormValues): string {
  const lines = [
    'Prosperity Growth Partners Ltd. — Corporate & Investor Enquiry',
    '------------------------------------------------------------',
    `Enquiry Type: ${values.enquiryType}`,
    `Full Name: ${values.fullName.trim()}`,
    `Email Address: ${values.email.trim()}`,
    `Organization: ${values.organization.trim() || 'Not specified'}`,
    `Subject: ${values.subject.trim()}`,
    '',
    'Message:',
    values.message.trim(),
  ];

  return lines.join('\n');
}

export function buildInvestorMailtoUrl(
  values: ContactFormValues,
  recipientEmail: string = GROUP_CONTACT.email
): string {
  const cleanSubject = `[PGP Enquiry: ${values.enquiryType}] ${values.subject.trim()}`;
  const body = formatEnquirySummary(values);
  const params = new URLSearchParams({
    subject: cleanSubject,
    body,
  });

  // URLSearchParams encodes spaces as '+', whereas mailto clients expect '%20'.
  return `mailto:${recipientEmail}?${params.toString().replace(/\+/g, '%20')}`;
}

export async function dispatchContactEnquiry(
  values: ContactFormValues,
  endpoint?: string,
  fetchImpl: typeof fetch = fetch
): Promise<SubmissionOutcome> {
  const mailtoUrl = buildInvestorMailtoUrl(values);
  const plainTextSummary = formatEnquirySummary(values);
  const trimmedEndpoint = endpoint?.trim();

  if (!trimmedEndpoint) {
    return {
      mode: 'email-handoff',
      mailtoUrl,
      plainTextSummary,
    };
  }

  try {
    const response = await fetchImpl(trimmedEndpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        recipient: 'Prosperity Growth Partners Ltd.',
        fullName: values.fullName.trim(),
        email: values.email.trim(),
        organization: values.organization.trim(),
        enquiryType: values.enquiryType,
        subject: values.subject.trim(),
        message: values.message.trim(),
      }),
    });

    if (!response.ok) {
      return {
        mode: 'endpoint-error',
        mailtoUrl,
        plainTextSummary,
        errorMessage: `The submission service responded with status ${response.status}. You may send your enquiry directly by email below.`,
      };
    }

    return {
      mode: 'endpoint-submitted',
      mailtoUrl,
      plainTextSummary,
    };
  } catch {
    return {
      mode: 'endpoint-error',
      mailtoUrl,
      plainTextSummary,
      errorMessage:
        'Unable to reach the configured submission service. You may send your pre-filled enquiry directly by email below.',
    };
  }
}
