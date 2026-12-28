import { Mail } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

export function ContactPage() {
  const email = SITE_CONFIG.contactEmail;
  const mailtoHref = `mailto:${email}?subject=${encodeURIComponent(
    'QR Smart Hub Inquiry'
  )}`;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-10">
      <header className="space-y-4">
        <h1 className="text-[clamp(2rem,3.6vw,2.75rem)] font-bold tracking-tight text-slate-900 leading-[1.15]">
          Contact Us
        </h1>
        <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
          QR Smart Hub is operated by the {SITE_CONFIG.operatorName}. Email us
          to share feedback, report a technical issue, request a new QR guide,
          or ask a question about privacy and site policies.
        </p>
      </header>

      <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-5">
        <h2 className="text-xl font-bold text-slate-900">Email us</h2>
        <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
          Our contact method is email. Write to us at{' '}
          <a
            href={`mailto:${email}`}
            className="font-medium text-blue-700 underline underline-offset-2 break-all"
          >
            {email}
          </a>{' '}
          and we will reply to the address you write from. We do not publish
          your details or share inquiries with advertisers.
        </p>
        <a
          href={mailtoHref}
          className="inline-flex min-h-[44px] items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors"
        >
          <Mail className="w-4 h-4" aria-hidden="true" />
          Send us an email
        </a>
      </section>

      <section className="space-y-4 text-slate-700 leading-relaxed">
        <h2 className="text-xl font-bold text-slate-900">
          Helpful details to include
        </h2>
        <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base text-slate-600">
          <li>Your device and browser (for example, iPhone Safari or Android Chrome)</li>
          <li>Which QR type or scanner mode you used</li>
          <li>Any error message or scanning issue you observed</li>
          <li>The page URL where the issue happened</li>
        </ul>
        <p className="text-sm text-slate-500 leading-relaxed">
          Please do not include sensitive passwords, Wi-Fi keys, or private
          payment details in contact messages.
        </p>
      </section>
    </div>
  );
}
