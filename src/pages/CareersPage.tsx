import { useState, type FormEvent } from 'react';
import { AlertCircle, ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { CAREERS_INFO, COMPANY_IDENTITY } from '../data/company';
import {
  buildCareersMailtoUrl,
  CAREER_INTEREST_AREAS,
  formatCareersSummary,
  INITIAL_CAREERS_VALUES,
  validateCareersForm,
  type CareerInterestArea,
  type CareersFormErrors,
  type CareersFormValues,
} from '../utils/careersForm';
import type { PageRoute } from '../utils/router';

interface CareersPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function CareersPage({ onNavigate }: CareersPageProps) {
  const [values, setValues] = useState<CareersFormValues>(INITIAL_CAREERS_VALUES);
  const [errors, setErrors] = useState<CareersFormErrors>({});
  const [mailtoUrl, setMailtoUrl] = useState<string | null>(null);
  const [summaryText, setSummaryText] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const handleChange = <K extends keyof CareersFormValues>(
    field: K,
    nextValue: CareersFormValues[K]
  ) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (mailtoUrl) {
      setMailtoUrl(null);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateCareersForm(values);
    if (!validation.isValid) {
      setErrors(validation.errors);
      setMailtoUrl(null);
      return;
    }

    setErrors({});
    setMailtoUrl(buildCareersMailtoUrl(values));
    setSummaryText(formatCareersSummary(values));
  };

  const handleCopy = async () => {
    if (!summaryText) return;
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const inputBase =
    'w-full px-3.5 py-3 sm:py-2.5 text-[16px] sm:text-[14.5px] text-ink-primary bg-white border rounded-[2px] transition-colors placeholder:text-ink-secondary/60';

  return (
    <>
      <PageHeader
        kicker="Careers"
        title="Verified Career Opportunities & Group Talent Pool"
        description="Building an institutional private equity and venture capital platform requires professionals defined by integrity, analytical rigour, and long-term commitment to Nepal’s economy."
        breadcrumbLabel="Careers"
        onNavigate={onNavigate}
      />

      {/* Current Verified Openings Status */}
      <section aria-labelledby="openings-heading" className="bg-white border-b border-line-subtle">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 py-14 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5">
              <p className="text-[13px] font-semibold text-brand-green tracking-[0.02em] mb-3">
                Current Vacancies
              </p>
              <h2
                id="openings-heading"
                className="font-editorial text-[clamp(1.65rem,2.4vw,2.2rem)] leading-[1.24] text-ink-primary"
              >
                {CAREERS_INFO.currentOpeningStatus}
              </h2>
              <p className="mt-4 text-[15px] leading-[1.74] text-ink-secondary">
                {CAREERS_INFO.currentOpeningDetail}
              </p>

              <div className="mt-6 pt-5 border-t border-line-subtle space-y-2 text-[14px]">
                <p className="text-ink-secondary">
                  Group Careers Desk:{' '}
                  <a
                    href={`mailto:${CAREERS_INFO.careersEmail}`}
                    className="font-semibold text-brand-green hover:underline break-all"
                  >
                    {CAREERS_INFO.careersEmail}
                  </a>
                </p>
                <a
                  href={COMPANY_IDENTITY.parentCareersUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-brand-green hover:text-brand-green-dark transition-colors"
                >
                  Prosperity Holdings Ltd. Careers Page
                  <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 border-t lg:border-t-0 lg:border-l border-line-subtle pt-8 lg:pt-0 lg:pl-12">
              <h3 className="text-[14px] font-semibold text-ink-primary pb-4 border-b border-line-subtle">
                Career Pathways Across the Group
              </h3>
              <div className="divide-y divide-line-subtle">
                {CAREERS_INFO.pathways.map((pathway) => (
                  <div key={pathway.title} className="py-5">
                    <h4 className="text-[16.5px] font-semibold text-ink-primary">
                      {pathway.title}
                    </h4>
                    <p className="mt-1.5 text-[14.5px] leading-[1.7] text-ink-secondary">
                      {pathway.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Working Principles + Talent Pool Expression of Interest */}
      <section aria-labelledby="talent-pool-heading" className="bg-canvas-secondary">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 py-14 sm:py-18 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            {/* Values */}
            <div className="lg:col-span-5">
              <p className="text-[13px] font-semibold text-brand-green tracking-[0.02em] mb-3">
                Institutional Culture
              </p>
              <h2
                id="talent-pool-heading"
                className="font-editorial text-[clamp(1.65rem,2.4vw,2.2rem)] leading-[1.24] text-ink-primary"
              >
                Register with the Prosperity Group Talent Pool
              </h2>
              <p className="mt-4 text-[15px] leading-[1.72] text-ink-secondary">
                As Prosperity Growth Partners Ltd. advances through its SEBON licensing process,
                we maintain a confidential record of candidates across investment analysis,
                compliance, finance, and operations.
              </p>

              <div className="mt-8 border-t border-line-subtle divide-y divide-line-subtle">
                {CAREERS_INFO.values.map((val) => (
                  <div key={val.title} className="py-4">
                    <h3 className="text-[15px] font-semibold text-ink-primary">{val.title}</h3>
                    <p className="mt-1 text-[13.5px] leading-[1.65] text-ink-secondary">
                      {val.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Talent Pool Form */}
            <div className="lg:col-span-7 bg-white border border-line-subtle p-6 sm:p-8 lg:p-10">
              <div className="pb-5 mb-6 border-b border-line-subtle">
                <h3 className="font-editorial text-[21px] text-ink-primary">
                  Expression of Interest
                </h3>
                <p className="mt-1.5 text-[14px] text-ink-secondary">
                  Complete the fields below to prepare an email directly to{' '}
                  <strong className="font-semibold text-ink-primary">
                    {CAREERS_INFO.careersEmail}
                  </strong>
                  . You may attach your CV in your email client before sending.
                </p>
              </div>

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="careers-full-name"
                      className="block text-[13px] font-semibold text-ink-primary mb-1.5"
                    >
                      Full Name <span className="text-brand-red-accessible">*</span>
                    </label>
                    <input
                      id="careers-full-name"
                      type="text"
                      required
                      value={values.fullName}
                      onChange={(e) => handleChange('fullName', e.target.value)}
                      aria-invalid={Boolean(errors.fullName)}
                      placeholder="Your full name"
                      className={`${inputBase} ${
                        errors.fullName
                          ? 'border-brand-red-accessible'
                          : 'border-line-subtle focus:border-brand-green'
                      }`}
                    />
                    {errors.fullName && (
                      <p
                        role="alert"
                        className="mt-1.5 text-[12.5px] text-brand-red-accessible flex items-center gap-1.5"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.fullName}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="careers-email"
                      className="block text-[13px] font-semibold text-ink-primary mb-1.5"
                    >
                      Email Address <span className="text-brand-red-accessible">*</span>
                    </label>
                    <input
                      id="careers-email"
                      type="email"
                      required
                      value={values.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      aria-invalid={Boolean(errors.email)}
                      placeholder="name@example.com"
                      className={`${inputBase} ${
                        errors.email
                          ? 'border-brand-red-accessible'
                          : 'border-line-subtle focus:border-brand-green'
                      }`}
                    />
                    {errors.email && (
                      <p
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
                  <div>
                    <label
                      htmlFor="careers-area"
                      className="block text-[13px] font-semibold text-ink-primary mb-1.5"
                    >
                      Area of Interest <span className="text-brand-red-accessible">*</span>
                    </label>
                    <select
                      id="careers-area"
                      value={values.areaOfInterest}
                      onChange={(e) =>
                        handleChange('areaOfInterest', e.target.value as CareerInterestArea)
                      }
                      className={`${inputBase} border-line-subtle focus:border-brand-green`}
                    >
                      {CAREER_INTEREST_AREAS.map((area) => (
                        <option key={area} value={area}>
                          {area}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="careers-profile"
                      className="block text-[13px] font-semibold text-ink-primary mb-1.5"
                    >
                      LinkedIn / Portfolio URL
                    </label>
                    <input
                      id="careers-profile"
                      type="url"
                      value={values.profileUrl}
                      onChange={(e) => handleChange('profileUrl', e.target.value)}
                      aria-invalid={Boolean(errors.profileUrl)}
                      placeholder="https://linkedin.com/in/..."
                      className={`${inputBase} ${
                        errors.profileUrl
                          ? 'border-brand-red-accessible'
                          : 'border-line-subtle focus:border-brand-green'
                      }`}
                    />
                    {errors.profileUrl && (
                      <p
                        role="alert"
                        className="mt-1.5 text-[12.5px] text-brand-red-accessible flex items-center gap-1.5"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.profileUrl}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="careers-about"
                    className="block text-[13px] font-semibold text-ink-primary mb-1.5"
                  >
                    Professional Summary <span className="text-brand-red-accessible">*</span>
                  </label>
                  <textarea
                    id="careers-about"
                    rows={4}
                    required
                    value={values.about}
                    onChange={(e) => handleChange('about', e.target.value)}
                    aria-invalid={Boolean(errors.about)}
                    placeholder="Briefly summarize your qualifications, relevant experience, and how you hope to contribute."
                    className={`${inputBase} resize-y ${
                      errors.about
                        ? 'border-brand-red-accessible'
                        : 'border-line-subtle focus:border-brand-green'
                    }`}
                  />
                  {errors.about && (
                    <p
                      role="alert"
                      className="mt-1.5 text-[12.5px] text-brand-red-accessible flex items-center gap-1.5"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.about}</span>
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[48px] text-[14px] font-semibold text-white bg-brand-green hover:bg-brand-green-dark transition-colors rounded-[2px] cursor-pointer"
                >
                  <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                  Prepare Talent Pool Email
                </button>
              </form>

              {mailtoUrl && (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-6 p-5 bg-canvas-secondary border border-brand-green/40"
                >
                  <p className="text-[14px] font-semibold text-ink-primary break-words">
                    Ready to Send to {CAREERS_INFO.careersEmail}
                  </p>
                  <p className="mt-1 text-[13.5px] leading-[1.65] text-ink-secondary">
                    Open your email client below to send your introduction and attach your CV, or
                    copy the formatted summary.
                  </p>
                  <div className="mt-4 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
                    <a
                      href={mailtoUrl}
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] text-[13.5px] font-semibold text-white bg-brand-green hover:bg-brand-green-dark transition-colors rounded-[2px]"
                    >
                      <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                      Open Pre-Filled Email
                    </a>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] text-[13.5px] font-semibold text-ink-primary bg-white border border-line-subtle hover:border-ink-primary transition-colors rounded-[2px] cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="w-4 h-4 text-brand-green shrink-0" aria-hidden="true" />
                          <span>Summary Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
                          <span>Copy Summary</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
