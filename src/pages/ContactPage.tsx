import { useState, type FormEvent } from 'react';
import { Send, Copy, Check, Mail, AlertCircle, CheckCircle2 } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

interface FormValues {
  fullName: string;
  email: string;
  subject: string;
  message: string;
  website: string; // honeypot
}

interface FieldErrors {
  fullName?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const inputClass =
  'w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100 transition-colors';

function validateForm(values: FormValues): FieldErrors {
  const errors: FieldErrors = {};
  if (values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (values.subject.trim().length < 3) {
    errors.subject = 'Please enter a short subject (at least 3 characters).';
  }
  if (values.message.trim().length < 10) {
    errors.message = 'Please enter a message of at least 10 characters.';
  }
  return errors;
}

export function ContactPage() {
  const [values, setValues] = useState<FormValues>({
    fullName: '',
    email: '',
    subject: '',
    message: '',
    website: '',
  });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverResult, setServerResult] = useState<
    | { type: 'sent'; message: string }
    | { type: 'not-configured'; message: string }
    | { type: 'error'; message: string }
    | null
  >(null);
  const [copiedDraft, setCopiedDraft] = useState(false);

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field as keyof FieldErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    setServerResult(null);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validateForm(values);
    setErrors(validationErrors);
    setServerResult(null);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: values.fullName.trim(),
          email: values.email.trim(),
          subject: values.subject.trim(),
          message: values.message.trim(),
          website: values.website,
        }),
      });

      let data: { delivered?: boolean; configured?: boolean; message?: string; error?: string } = {};
      try {
        data = await response.json();
      } catch {
        // Non-JSON response on static hosting without /api backend
      }

      if (response.ok && data.delivered) {
        setServerResult({
          type: 'sent',
          message: data.message || 'Thank you. Your message has been sent successfully.',
        });
        setValues({ fullName: '', email: '', subject: '', message: '', website: '' });
      } else if (response.status === 503 || data.configured === false) {
        setServerResult({
          type: 'not-configured',
          message:
            'Automated email delivery is currently unavailable on this host, so your message was not sent automatically. Please copy your drafted message below and resend once direct support email is active.',
        });
      } else if (response.status === 404 || response.status === 405) {
        setServerResult({
          type: 'not-configured',
          message:
            'Direct form email delivery is currently unavailable on this host, so your message was not sent automatically. You can copy your drafted message below.',
        });
      } else {
        setServerResult({
          type: 'error',
          message:
            data.error ||
            'We could not deliver your message right now. Please check your details and try again shortly.',
        });
      }
    } catch {
      setServerResult({
        type: 'not-configured',
        message:
          'Unable to reach the contact mail service right now, so your message has not been sent. Please copy your drafted message below and try again later.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const formattedDraft = `Name: ${values.fullName.trim()}\nEmail: ${values.email.trim()}\nSubject: ${values.subject.trim()}\n\n${values.message.trim()}`;

  const mailtoHref = SITE_CONFIG.contactEmail
    ? `mailto:${encodeURIComponent(SITE_CONFIG.contactEmail)}?subject=${encodeURIComponent(
        values.subject.trim() || `${SITE_CONFIG.brandName} Inquiry`
      )}&body=${encodeURIComponent(formattedDraft)}`
    : null;

  const handleCopyDraft = async () => {
    try {
      await navigator.clipboard.writeText(formattedDraft);
      setCopiedDraft(true);
      setTimeout(() => setCopiedDraft(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <div className="lg:col-span-5 space-y-5">
          <h1 className="text-[clamp(2rem,3.6vw,2.75rem)] font-bold tracking-tight text-slate-900 leading-[1.15]">
            Contact Us
          </h1>
          <p className="text-base text-slate-600 leading-relaxed">
            Use this form to share feedback, report a technical issue, request a new QR guide, or ask a question about privacy and site policies. We do not publish your details or share inquiries with advertisers.
          </p>

          <div className="border-t border-slate-200 pt-5 space-y-4 text-sm text-slate-700">
            <div>
              <p className="font-semibold text-slate-900">Helpful topics to include</p>
              <ul className="mt-1.5 list-disc pl-5 space-y-1 text-slate-600 text-xs sm:text-sm">
                <li>Your device and browser (for example, iPhone Safari or Android Chrome)</li>
                <li>Which QR type or scanner mode you used</li>
                <li>Any error message or scanning issue you observed</li>
              </ul>
            </div>

            {SITE_CONFIG.contactEmail && (
              <div>
                <p className="font-semibold text-slate-900">Direct email address</p>
                <a
                  href={`mailto:${SITE_CONFIG.contactEmail}`}
                  className="text-blue-700 hover:underline break-all"
                >
                  {SITE_CONFIG.contactEmail}
                </a>
              </div>
            )}

            <p className="text-xs text-slate-500 leading-relaxed">
              Please do not include sensitive passwords, Wi-Fi keys, or private payment details in contact messages.
            </p>
          </div>
        </div>

        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            {/* Honeypot field hidden from users and screen readers */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor="contact-website">Website</label>
              <input
                id="contact-website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={values.website}
                onChange={(e) => handleChange('website', e.target.value)}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="contact-name" className="block text-sm font-medium text-slate-800 mb-1.5">
                  Full Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={values.fullName}
                  onChange={(e) => handleChange('fullName', e.target.value)}
                  placeholder="Your full name"
                  autoComplete="name"
                  aria-invalid={Boolean(errors.fullName)}
                  className={inputClass}
                />
                {errors.fullName && (
                  <p role="alert" className="mt-1.5 text-xs text-red-700">
                    {errors.fullName}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-sm font-medium text-slate-800 mb-1.5">
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={values.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  placeholder="you@domain.com"
                  autoComplete="email"
                  aria-invalid={Boolean(errors.email)}
                  className={inputClass}
                />
                {errors.email && (
                  <p role="alert" className="mt-1.5 text-xs text-red-700">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="contact-subject" className="block text-sm font-medium text-slate-800 mb-1.5">
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                required
                value={values.subject}
                onChange={(e) => handleChange('subject', e.target.value)}
                placeholder="How can we help?"
                aria-invalid={Boolean(errors.subject)}
                className={inputClass}
              />
              {errors.subject && (
                <p role="alert" className="mt-1.5 text-xs text-red-700">
                  {errors.subject}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-sm font-medium text-slate-800 mb-1.5">
                Message
              </label>
              <textarea
                id="contact-message"
                rows={5}
                required
                value={values.message}
                onChange={(e) => handleChange('message', e.target.value)}
                placeholder="Write your question, feedback, or bug report..."
                aria-invalid={Boolean(errors.message)}
                className={inputClass}
              />
              {errors.message && (
                <p role="alert" className="mt-1.5 text-xs text-red-700">
                  {errors.message}
                </p>
              )}
            </div>

            {serverResult?.type === 'sent' && (
              <div
                role="status"
                className="flex items-start gap-2.5 p-4 bg-emerald-50 border border-emerald-200 rounded-xl text-sm text-emerald-900"
              >
                <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{serverResult.message}</span>
              </div>
            )}

            {serverResult?.type === 'not-configured' && (
              <div
                role="alert"
                className="space-y-3 p-4 bg-amber-50 border border-amber-200 rounded-xl text-sm text-amber-950"
              >
                <div className="flex items-start gap-2.5">
                  <AlertCircle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold">Message not sent automatically</p>
                    <p className="mt-1 text-amber-900 leading-relaxed">{serverResult.message}</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={handleCopyDraft}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-800 bg-white border border-amber-300 hover:border-amber-500 rounded-lg transition-colors"
                  >
                    {copiedDraft ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedDraft ? 'Message Copied' : 'Copy Message'}</span>
                  </button>
                  {mailtoHref && (
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>Open in Email App</span>
                    </a>
                  )}
                </div>
              </div>
            )}

            {serverResult?.type === 'error' && (
              <div
                role="alert"
                className="flex items-start gap-2.5 p-4 bg-red-50 border border-red-200 rounded-xl text-sm text-red-900"
              >
                <AlertCircle className="w-5 h-5 text-red-700 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{serverResult.message}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors disabled:opacity-60"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
              <span>{submitting ? 'Sending...' : 'Send Message'}</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
