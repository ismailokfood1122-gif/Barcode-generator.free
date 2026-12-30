import { useState } from 'react';
import { Mail, Copy, Check, ShieldCheck, MessageSquare } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

export function ContactPage() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const contactEmail = SITE_CONFIG.contactEmail || 'Tiktokfistvarljani@gmail.com';
  const plainMailtoHref = `mailto:${contactEmail}`;
  const mailtoHref = `mailto:${contactEmail}?subject=${encodeURIComponent(
    `${SITE_CONFIG.brandName} Support Inquiry`
  )}`;

  const handleCopyEmail = async () => {
    let copied = false;
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(contactEmail);
        copied = true;
      } catch {
        copied = false;
      }
    }

    if (!copied && typeof document !== 'undefined') {
      try {
        const helper = document.createElement('textarea');
        helper.value = contactEmail;
        helper.setAttribute('readonly', '');
        helper.style.position = 'fixed';
        helper.style.opacity = '0';
        helper.style.pointerEvents = 'none';
        document.body.appendChild(helper);
        helper.focus();
        helper.select();
        copied = document.execCommand('copy');
        document.body.removeChild(helper);
      } catch {
        copied = false;
      }
    }

    if (copied) {
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-10">
      <header className="space-y-4">
        <h1 className="text-[clamp(2rem,3.6vw,2.75rem)] font-bold tracking-tight text-slate-900 leading-[1.15]">
          Contact Us
        </h1>
        <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
          Have a question, technical bug report, guide suggestion, or privacy inquiry? Reach the {SITE_CONFIG.operatorName} directly by email.
        </p>
      </header>

      {/* Direct Contact Details Card (no web form) */}
      <section
        aria-labelledby="direct-contact-heading"
        className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-8 space-y-6"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pb-6 border-b border-slate-200">
          <div>
            <p className="text-xs font-medium text-slate-500">Website Operator</p>
            <h2 id="direct-contact-heading" className="mt-1 text-lg font-bold text-slate-900">
              {SITE_CONFIG.operatorName}
            </h2>
          </div>

          <div className="min-w-0">
            <p className="text-xs font-medium text-slate-500">Direct Support Email</p>
            <a
              href={plainMailtoHref}
              className="mt-1 inline-block text-base sm:text-lg font-semibold text-blue-700 hover:text-blue-900 underline underline-offset-4 break-all"
            >
              {contactEmail}
            </a>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
          <a
            href={mailtoHref}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors"
          >
            <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Email {SITE_CONFIG.operatorName}</span>
          </a>

          <button
            type="button"
            onClick={handleCopyEmail}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 text-sm font-medium text-slate-800 bg-white border border-slate-300 hover:border-blue-600 hover:text-blue-700 rounded-lg transition-colors"
          >
            {copiedEmail ? (
              <>
                <Check className="w-4 h-4 text-emerald-700 shrink-0" aria-hidden="true" />
                <span>Email Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Copy Email Address</span>
              </>
            )}
          </button>
        </div>
      </section>

      {/* Helpful Email Guidance */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <section className="bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-3">
          <div className="flex items-center gap-2 text-slate-900">
            <MessageSquare className="w-4 h-4 text-blue-700 shrink-0" aria-hidden="true" />
            <h2 className="text-base font-semibold">What to include for faster help</h2>
          </div>
          <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-600 leading-relaxed">
            <li>Your device and browser (for example, Android Chrome or iPhone Safari)</li>
            <li>Which QR generator tab or scanner mode you were using</li>
            <li>Steps to reproduce any issue or broken behavior you noticed</li>
          </ul>
        </section>

        <section className="bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-3">
          <div className="flex items-center gap-2 text-slate-900">
            <ShieldCheck className="w-4 h-4 text-blue-700 shrink-0" aria-hidden="true" />
            <h2 className="text-base font-semibold">Privacy &amp; security note</h2>
          </div>
          <p className="text-sm text-slate-600 leading-relaxed">
            To protect your privacy, {SITE_CONFIG.brandName} does not use an on-site contact form or store messages on a web database. Please avoid sending sensitive Wi-Fi passwords, private keys, or financial details by email.
          </p>
        </section>
      </div>
    </div>
  );
}
