import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildInvestorMailtoUrl,
  dispatchContactEnquiry,
  formatEnquirySummary,
  INITIAL_CONTACT_VALUES,
  validateContactForm,
  type ContactFormValues,
} from './contactForm';

const VALID_SAMPLE: ContactFormValues = {
  fullName: 'Aarav Shrestha',
  email: 'aarav.shrestha@institution.com.np',
  organization: 'Himalayan Institutional Capital',
  enquiryType: 'Request Investor Deck',
  subject: 'Institutional Deck Request for Proposed Fund',
  message: 'We would appreciate reviewing the institutional overview and governance documentation.',
};

test('validateContactForm rejects empty required fields', () => {
  const result = validateContactForm(INITIAL_CONTACT_VALUES);
  assert.equal(result.isValid, false);
  assert.ok(result.errors.fullName);
  assert.ok(result.errors.email);
  assert.ok(result.errors.subject);
  assert.ok(result.errors.message);
});

test('validateContactForm rejects malformed email and short message', () => {
  const result = validateContactForm({
    ...VALID_SAMPLE,
    email: 'not-an-email',
    message: 'Too short',
  });
  assert.equal(result.isValid, false);
  assert.ok(result.errors.email);
  assert.ok(result.errors.message);
  assert.equal(result.errors.fullName, undefined);
});

test('validateContactForm accepts complete valid enquiry', () => {
  const result = validateContactForm(VALID_SAMPLE);
  assert.equal(result.isValid, true);
  assert.deepEqual(result.errors, {});
});

test('buildInvestorMailtoUrl formats recipient, subject, and body with %20 spaces', () => {
  const url = buildInvestorMailtoUrl(VALID_SAMPLE);
  assert.ok(url.startsWith('mailto:info@prosperityholdings.com.np?'));
  assert.ok(!url.includes('+'));
  assert.ok(url.includes(encodeURIComponent('[PGP Enquiry: Request Investor Deck]')));
  assert.ok(url.includes(encodeURIComponent('Aarav Shrestha')));
});

test('formatEnquirySummary handles omitted organization cleanly', () => {
  const summary = formatEnquirySummary({ ...VALID_SAMPLE, organization: '   ' });
  assert.ok(summary.includes('Organization: Not specified'));
});

test('dispatchContactEnquiry returns honest email-handoff when no endpoint is configured', async () => {
  const outcome = await dispatchContactEnquiry(VALID_SAMPLE, '');
  assert.equal(outcome.mode, 'email-handoff');
  assert.ok(outcome.mailtoUrl.startsWith('mailto:info@prosperityholdings.com.np?'));
  assert.ok(outcome.plainTextSummary.includes('Himalayan Institutional Capital'));
});

test('dispatchContactEnquiry submits to configured endpoint and handles 2xx success', async () => {
  let calledUrl = '';
  const mockFetch = (async (input: string | URL | Request) => {
    calledUrl = String(input);
    return new Response(JSON.stringify({ ok: true }), { status: 200 });
  }) as typeof fetch;

  const outcome = await dispatchContactEnquiry(
    VALID_SAMPLE,
    'https://api.example.com/enquiries',
    mockFetch
  );
  assert.equal(calledUrl, 'https://api.example.com/enquiries');
  assert.equal(outcome.mode, 'endpoint-submitted');
});

test('dispatchContactEnquiry handles failed HTTP response gracefully with mailto fallback', async () => {
  const mockFetch = (async () => new Response('Server error', { status: 503 })) as typeof fetch;
  const outcome = await dispatchContactEnquiry(
    VALID_SAMPLE,
    'https://api.example.com/enquiries',
    mockFetch
  );
  assert.equal(outcome.mode, 'endpoint-error');
  assert.ok(outcome.errorMessage?.includes('503'));
  assert.ok(outcome.mailtoUrl.startsWith('mailto:'));
});
