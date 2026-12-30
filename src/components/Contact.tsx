import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  Copy,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import {
  COMPANY_IDENTITY,
  ENQUIRY_TYPES,
  GROUP_CONTACT,
  type EnquiryType,
} from '../data/company';
import {
  dispatchContactEnquiry,
  INITIAL_CONTACT_VALUES,
  validateContactForm,
  type ContactFormErrors,
  type ContactFormValues,
  type SubmissionOutcome,
} from '../utils/contactForm';

export interface ContactPrefill {
  enquiryType: EnquiryType;
  subject: string;
  nonce: number;
}

interface ContactProps {
  prefill: ContactPrefill | null;
}

export function Contact({ prefill }: ContactProps) {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_CONTACT_VALUES);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [outcome, setOutcome] = useState<SubmissionOutcome | null>(null);
  const [copied, setCopied] = useState(false);
  const [prefillNotice, setPrefillNotice] = useState<string | null>(null);

  const nameInputRef = useRef<HTMLInputElement>(null);
  const configuredEndpoint = (import.meta.env.VITE_CONTACT_FORM_ENDPOINT as string | undefined)?.trim();

  useEffect(() => {
    if (!prefill) return;
    setValues((prev) => ({
      ...prev,
      enquiryType: prefill.enquiryType,
      subject: prefill.subject,
    }));
    setErrors((prev) => ({
      ...prev,
      enquiryType: undefined,
      subject: undefined,
    }));
    setOutcome(null);
    setPrefillNotice(`Enquiry form pre-configured for: ${prefill.enquiryType}`);
    // Focus name field smoothly once scroll settles
    const timer = window.setTimeout(() => {
      nameInputRef.current?.focus({ preventScroll: true });
    }, 350);
    return () => window.clearTimeout(timer);
  }, [prefill]);

  const handleFieldChange = <K extends keyof ContactFormValues>(
    field: K,
    nextValue: ContactFormValues[K]
  ) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (outcome) {
      setOutcome(null);
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateContactForm(values);

    if (!validation.isValid) {
      setErrors(validation.errors);
      setOutcome(null);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    const result = await dispatchContactEnquiry(values, configuredEndpoint);
    setIsSubmitting(false);
    setOutcome(result);

    if (result.mode === 'endpoint-submitted') {
      setValues(INITIAL_CONTACT_VALUES);
      setPrefillNotice(null);
    }
  };

  const handleCopySummary = async () => {
    if (!outcome) return;
    try {
      await navigator.clipboard.writeText(outcome.plainTextSummary);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setValues(INITIAL_CONTACT_VALUES);
    setErrors({});
    setOutcome(null);
    setPrefillNotice(null);
  };

  const inputBaseClass =
    'w-full px-3.5 py-3 sm:py-2.5 text-[16px] sm:text-[14.5px] text-ink-primary bg-white border rounded-[2px] transition-colors placeholder:text-ink-secondary/60';

  return (
    <section id="contact" aria-labelledby="contact-heading" className="bg-white">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 py-14 sm:py-18 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Verified Prosperity Holdings Group Contact Details */}
          <div className="lg:col-span-5">
            <p className="text-[13px] font-semibold text-brand-green tracking-[0.02em] mb-3">
              Contact
            </p>

            <h2
              id="contact-heading"
              className="font-editorial text-[clamp(1.75rem,2.6vw,2.4rem)] leading-[1.24] text-ink-primary text-balance"
            >
              Initiate a Confidential Conversation
            </h2>

            <p className="mt-5 text-[15px] leading-[1.74] text-ink-secondary">
              We welcome enquiries from institutional investors, business owners, entrepreneurs,
              and strategic partners aligned with long-term enterprise growth in Nepal.
            </p>

            {/* Explicitly Labelled Parent-Group Contact Block */}
            <div className="mt-9 p-6 sm:p-7 bg-canvas-secondary border border-line-subtle">
              <p className="text-[13px] font-semibold text-ink-primary">
                {GROUP_CONTACT.sectionLabel}
              </p>
              <p className="mt-1.5 text-[13px] leading-[1.65] text-ink-secondary">
                {GROUP_CONTACT.designationNote}
              </p>

              <dl className="mt-6 space-y-5 border-t border-line-subtle pt-6">
                <div className="flex items-start gap-3.5">
                  <MapPin
                    className="w-4 h-4 text-brand-green mt-1 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-[12px] font-semibold text-ink-secondary">
                      Registered Group Office
                    </dt>
                    <dd className="mt-0.5 text-[14.5px] font-medium text-ink-primary leading-[1.55]">
                      {GROUP_CONTACT.addressLine1}
                      <br />
                      {GROUP_CONTACT.addressLine2}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone
                    className="w-4 h-4 text-brand-green mt-1 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-[12px] font-semibold text-ink-secondary">
                      Telephone (Prosperity Holdings Group)
                    </dt>
                    <dd className="mt-0.5">
                      <a
                        href={GROUP_CONTACT.phoneHref}
                        className="text-[14.5px] font-medium text-ink-primary hover:text-brand-green transition-colors tabular-nums"
                      >
                        {GROUP_CONTACT.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail
                    className="w-4 h-4 text-brand-green mt-1 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-[12px] font-semibold text-ink-secondary">
                      Email (Prosperity Holdings Investor Relations)
                    </dt>
                    <dd className="mt-0.5">
                      <a
                        href={`mailto:${GROUP_CONTACT.email}`}
                        className="text-[14.5px] font-medium text-ink-primary hover:text-brand-green transition-colors break-all"
                      >
                        {GROUP_CONTACT.email}
                      </a>
                    </dd>
                  </div>
                </div>
              </dl>

              <div className="mt-6 pt-5 border-t border-line-subtle flex flex-col gap-2 text-[13px] text-ink-secondary">
                <p>
                  <strong className="font-semibold text-ink-primary">
                    Investor Grievance Channel:
                  </strong>{' '}
                  {GROUP_CONTACT.grievanceOfficer} (
                  <a
                    href={`mailto:${GROUP_CONTACT.grievanceEmail}`}
                    className="text-brand-green hover:underline break-all"
                  >
                    {GROUP_CONTACT.grievanceEmail}
                  </a>
                  )
                </p>
                <a
                  href={COMPANY_IDENTITY.parentContactUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-brand-green hover:text-brand-green-dark transition-colors mt-1"
                >
                  Visit Prosperity Holdings Ltd. Contact Page
                  <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Accessible Validated Contact Form */}
          <div className="lg:col-span-7">
            <div className="border border-line-subtle p-6 sm:p-8 lg:p-10 bg-white">
              <div className="pb-6 mb-7 border-b border-line-subtle">
                <h3 className="font-editorial text-[22px] text-ink-primary">
                  Enquiry Form
                </h3>
                <p className="mt-1.5 text-[14px] text-ink-secondary">
                  {configuredEndpoint
                    ? 'Complete the fields below to transmit your enquiry to our investor relations desk.'
                    : 'Complete the fields below to validate and prepare a pre-addressed email directly to Prosperity Holdings group investor relations.'}
                </p>
              </div>

              {prefillNotice && (
                <div
                  role="status"
                  className="mb-6 px-4 py-3 bg-canvas-secondary border border-line-subtle text-[13.5px] text-ink-primary flex items-center justify-between gap-4"
                >
                  <span>{prefillNotice}</span>
                  <button
                    type="button"
                    onClick={() => setPrefillNotice(null)}
                    className="text-[12.5px] font-semibold text-ink-secondary hover:text-ink-primary cursor-pointer whitespace-nowrap"
                  >
                    Dismiss
                  </button>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Full Name */}
                  <div>
                    <label
                      htmlFor="contact-full-name"
                      className="block text-[13px] font-semibold text-ink-primary mb-1.5"
                    >
                      Full Name <span className="text-brand-red-accessible" aria-hidden="true">*</span>
                    </label>
                    <input
                      ref={nameInputRef}
                      id="contact-full-name"
                      name="fullName"
                      type="text"
                      required
                      autoComplete="name"
                      value={values.fullName}
                      onChange={(e) => handleFieldChange('fullName', e.target.value)}
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={errors.fullName ? 'contact-full-name-error' : undefined}
                      placeholder="e.g. Rajeshwor Adhikari"
                      className={`${inputBaseClass} ${
                        errors.fullName ? 'border-brand-red-accessible' : 'border-line-subtle focus:border-brand-green'
                      }`}
                    />
                    {errors.fullName && (
                      <p
                        id="contact-full-name-error"
                        role="alert"
                        className="mt-1.5 text-[12.5px] text-brand-red-accessible flex items-center gap-1.5"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.fullName}</span>
                      </p>
                    )}
                  </div>

                  {/* Email Address */}
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-[13px] font-semibold text-ink-primary mb-1.5"
                    >
                      Email Address <span className="text-brand-red-accessible" aria-hidden="true">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      value={values.email}
                      onChange={(e) => handleFieldChange('email', e.target.value)}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      placeholder="name@organization.com"
                      className={`${inputBaseClass} ${
                        errors.email ? 'border-brand-red-accessible' : 'border-line-subtle focus:border-brand-green'
                      }`}
                    />
                    {errors.email && (
                      <p
                        id="contact-email-error"
                        role="alert"
                        className="mt-1.5 text-[12.5px] text-brand-red-accessible flex items-center gap-1.5"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Organization */}
                  <div>
                    <label
                      htmlFor="contact-organization"
                      className="block text-[13px] font-semibold text-ink-primary mb-1.5"
                    >
                      Organization
                    </label>
                    <input
                      id="contact-organization"
                      name="organization"
                      type="text"
                      autoComplete="organization"
                      value={values.organization}
                      onChange={(e) => handleFieldChange('organization', e.target.value)}
                      placeholder="Institution, company, or fund"
                      className={`${inputBaseClass} border-line-subtle focus:border-brand-green`}
                    />
                  </div>

                  {/* Enquiry Type */}
                  <div>
                    <label
                      htmlFor="contact-enquiry-type"
                      className="block text-[13px] font-semibold text-ink-primary mb-1.5"
                    >
                      Enquiry Type <span className="text-brand-red-accessible" aria-hidden="true">*</span>
                    </label>
                    <select
                      id="contact-enquiry-type"
                      name="enquiryType"
                      value={values.enquiryType}
                      onChange={(e) =>
                        handleFieldChange('enquiryType', e.target.value as EnquiryType)
                      }
                      aria-invalid={Boolean(errors.enquiryType)}
                      className={`${inputBaseClass} border-line-subtle focus:border-brand-green`}
                    >
                      {ENQUIRY_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Subject */}
                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-[13px] font-semibold text-ink-primary mb-1.5"
                  >
                    Subject <span className="text-brand-red-accessible" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    required
                    value={values.subject}
                    onChange={(e) => handleFieldChange('subject', e.target.value)}
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                    placeholder="Concise summary of your enquiry"
                    className={`${inputBaseClass} ${
                      errors.subject ? 'border-brand-red-accessible' : 'border-line-subtle focus:border-brand-green'
                    }`}
                  />
                  {errors.subject && (
                    <p
                      id="contact-subject-error"
                      role="alert"
                      className="mt-1.5 text-[12.5px] text-brand-red-accessible flex items-center gap-1.5"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.subject}</span>
                    </p>
                  )}
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-[13px] font-semibold text-ink-primary mb-1.5"
                  >
                    Message <span className="text-brand-red-accessible" aria-hidden="true">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    value={values.message}
                    onChange={(e) => handleFieldChange('message', e.target.value)}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    placeholder="Please describe your institutional profile, enquiry details, or preferred timing for a briefing."
                    className={`${inputBaseClass} resize-y ${
                      errors.message ? 'border-brand-red-accessible' : 'border-line-subtle focus:border-brand-green'
                    }`}
                  />
                  {errors.message && (
                    <p
                      id="contact-message-error"
                      role="alert"
                      className="mt-1.5 text-[12.5px] text-brand-red-accessible flex items-center gap-1.5"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                {/* Submit Controls */}
                <div className="pt-2 flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-4">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[48px] text-[14px] font-semibold text-white bg-brand-green hover:bg-brand-green-dark disabled:opacity-60 transition-colors rounded-[2px] cursor-pointer whitespace-nowrap"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                        <span>Submitting Enquiry…</span>
                      </>
                    ) : configuredEndpoint ? (
                      <>
                        <Send className="w-4 h-4" aria-hidden="true" />
                        <span>Submit Enquiry</span>
                      </>
                    ) : (
                      <>
                        <Mail className="w-4 h-4" aria-hidden="true" />
                        <span>Prepare Email Enquiry</span>
                      </>
                    )}
                  </button>

                  <p className="text-[12.5px] text-ink-secondary">
                    Fields marked <span className="text-brand-red-accessible">*</span> are required.
                  </p>
                </div>
              </form>

              {/* Honest Submission / Direct Email Handoff Feedback */}
              {outcome && outcome.mode === 'email-handoff' && (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-7 p-6 bg-canvas-secondary border border-brand-green/40"
                >
                  <p className="text-[14.5px] font-semibold text-ink-primary">
                    Enquiry Validated — Ready to Send via Email
                  </p>
                  <p className="mt-1.5 text-[13.5px] leading-[1.68] text-ink-secondary">
                    Direct online form submission is not yet connected to a backend mail server. To
                    ensure your message reaches the Prosperity Holdings group investor relations
                    desk at{' '}
                    <strong className="font-semibold text-ink-primary">
                      {GROUP_CONTACT.email}
                    </strong>
                    , open your email client below or copy the formatted enquiry text.
                  </p>

                  <div className="mt-5 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
                    <a
                      href={outcome.mailtoUrl}
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] text-[13.5px] font-semibold text-white bg-brand-green hover:bg-brand-green-dark transition-colors rounded-[2px] whitespace-nowrap"
                    >
                      <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                      Open Pre-Filled Email
                    </a>

                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] text-[13.5px] font-semibold text-ink-primary bg-white border border-line-subtle hover:border-ink-primary transition-colors rounded-[2px] cursor-pointer whitespace-nowrap"
                    >
                      {copied ? (
                        <>
                          <Check className="w-4 h-4 text-brand-green shrink-0" aria-hidden="true" />
                          <span>Enquiry Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
                          <span>Copy Enquiry Text</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={handleReset}
                      className="px-3 py-2.5 min-h-[44px] text-[13px] font-medium text-ink-secondary hover:text-ink-primary transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Clear Form
                    </button>
                  </div>
                </div>
              )}

              {outcome && outcome.mode === 'endpoint-submitted' && (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-7 p-6 bg-canvas-secondary border border-brand-green/50"
                >
                  <p className="text-[14.5px] font-semibold text-brand-green">
                    Enquiry Received
                  </p>
                  <p className="mt-1.5 text-[13.5px] leading-[1.68] text-ink-secondary">
                    Thank you. Your enquiry has been transmitted to the investor relations team for
                    review under confidentiality.
                  </p>
                </div>
              )}

              {outcome && outcome.mode === 'endpoint-error' && (
                <div
                  role="alert"
                  className="mt-7 p-6 bg-canvas-secondary border border-brand-red-accessible/50"
                >
                  <p className="text-[14.5px] font-semibold text-brand-red-accessible">
                    Direct Submission Unavailable
                  </p>
                  <p className="mt-1.5 text-[13.5px] leading-[1.68] text-ink-secondary">
                    {outcome.errorMessage}
                  </p>
                  <div className="mt-4 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
                    <a
                      href={outcome.mailtoUrl}
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] text-[13.5px] font-semibold text-white bg-brand-green hover:bg-brand-green-dark transition-colors rounded-[2px] whitespace-nowrap"
                    >
                      <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                      Send via Email Instead
                    </a>
                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] text-[13.5px] font-semibold text-ink-primary bg-white border border-line-subtle hover:border-ink-primary transition-colors rounded-[2px] cursor-pointer whitespace-nowrap"
                    >
                      <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
                      {copied ? 'Enquiry Copied' : 'Copy Enquiry Text'}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
