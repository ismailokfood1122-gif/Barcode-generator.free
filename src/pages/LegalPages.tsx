import { SITE_CONFIG } from '../config/siteConfig';
import type { CookieConsentValue } from '../components/Layout';

interface LegalNavProps {
  onNavigate: (path: string) => void;
}

function LegalHeader({ title, summary }: { title: string; summary: string }) {
  return (
    <header className="space-y-3 border-b border-slate-200 pb-6">
      <p className="text-xs text-slate-500">Last updated: {SITE_CONFIG.lastUpdated}</p>
      <h1 className="text-[clamp(2rem,3.5vw,2.6rem)] font-bold tracking-tight text-slate-900 leading-[1.15]">
        {title}
      </h1>
      <p className="text-base text-slate-600 leading-relaxed max-w-2xl">{summary}</p>
    </header>
  );
}

export function PrivacyPolicyPage({ onNavigate }: LegalNavProps) {
  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-8 text-sm sm:text-base text-slate-700 leading-relaxed">
      <LegalHeader
        title="Privacy Policy"
        summary={`How ${SITE_CONFIG.brandName} handles data when you generate QR codes, scan images or camera feeds, manage cookies, or send a contact inquiry.`}
      />

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">1. Local QR Code Processing</h2>
        <p>
          QR codes generated on {SITE_CONFIG.brandName}—including website URLs, plain text messages, phone numbers, email addresses, Wi-Fi network credentials, WhatsApp links, vCard contact details, and Google Maps links—are generated entirely inside your web browser. We do not transmit, save, or sell the data you enter into the generator.
        </p>
        <p>
          Logo images uploaded for center placement are read locally into browser memory only to render your PNG, JPG, or SVG download and are not uploaded to our servers.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">2. Camera Access &amp; Image Scanning</h2>
        <p>
          When you use the QR Code Scanner with a camera, your browser asks for permission before activating the video feed. Video frames and uploaded images are decoded locally on your device using client-side JavaScript. We do not record video, capture photos, or transmit scanned results to a remote database.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">3. Contact Form Information</h2>
        <p>
          When you submit the Contact Us form, we process the full name, email address, subject, and message you enter solely to respond to your inquiry. If server email delivery is configured by the site operator, the message is forwarded through that configured email provider. When server email delivery is not configured, the form notifies you clearly and does not store your submission.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">4. Cookies &amp; Third-Party Advertising (Google AdSense)</h2>
        <p>
          We store your cookie preference locally in your browser so we can remember whether you accepted optional cookies or selected essential storage only.
        </p>
        <p>
          If the site operator enables Google AdSense or another third-party advertising network after approval, third-party vendors including Google may use cookies to serve ads based on a visitor&apos;s prior visits to this website or other websites. Google&apos;s use of advertising cookies enables it and its partners to serve ads to users based on their visit to this site and/or other sites on the Internet.
        </p>
        <p>
          Users may opt out of personalized advertising by visiting{' '}
          <a
            href="https://adssettings.google.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-700 underline underline-offset-2"
          >
            Google Ads Settings
          </a>
          , or review further details in our{' '}
          <a
            href="/cookie-policy"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/cookie-policy');
            }}
            className="text-blue-700 underline underline-offset-2"
          >
            Cookie Policy
          </a>
          .
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">5. Server Logs &amp; Security</h2>
        <p>
          Like most web hosting platforms, our hosting provider may collect standard technical logs such as IP address, browser type, requested URL, and timestamp to maintain site security, prevent abuse, and diagnose outages.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">6. Your Rights &amp; Contact Information</h2>
        <p>
          Depending on your location, you may have the right to request access, correction, or deletion of personal data you have directly sent to us (for example, via email). Because QR generation and scanning run locally without user accounts, we hold no account profiles to retrieve.
        </p>
        <p>
          Publisher: {SITE_CONFIG.legalEntityNote}.<br />
          Privacy Contact:{' '}
          <a href={`mailto:${SITE_CONFIG.contactEmail}`} className="text-blue-700 underline underline-offset-2">
            {SITE_CONFIG.contactEmail}
          </a>
        </p>
      </section>
    </article>
  );
}

export function TermsPage({ onNavigate }: LegalNavProps) {
  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-8 text-sm sm:text-base text-slate-700 leading-relaxed">
      <LegalHeader
        title="Terms and Conditions"
        summary={`Please read these terms carefully before using the ${SITE_CONFIG.brandName} website, QR code generator, and scanner tools.`}
      />

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">1. Acceptance of Terms</h2>
        <p>
          By accessing or using {SITE_CONFIG.brandName}, you agree to be bound by these Terms and Conditions and our{' '}
          <a
            href="/privacy-policy"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/privacy-policy');
            }}
            className="text-blue-700 underline underline-offset-2"
          >
            Privacy Policy
          </a>
          . If you do not agree, please discontinue use of the website.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">2. Permitted Use &amp; User Content</h2>
        <p>
          You may use {SITE_CONFIG.brandName} for personal, educational, and commercial QR code creation and scanning. You are solely responsible for the content you encode into QR codes and any custom logo images you upload. You agree not to use this website to generate QR codes that promote illegal activity, phishing, malware, fraud, copyright infringement, or deceptive redirects.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">3. No Guarantee of Continuous Availability</h2>
        <p>
          The website and its tools are provided &ldquo;as is&rdquo; and &ldquo;as available&rdquo;. While we aim for accurate encoding and high compatibility, we do not guarantee uninterrupted access, error-free operation across every camera or device model, or compatibility with every third-party scanning application.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">4. Print Verification Responsibility</h2>
        <p>
          Always test exported QR codes on multiple mobile devices and physical sample prints before investing in commercial printing, signage, or product packaging. {SITE_CONFIG.brandName} is not liable for printing costs or losses arising from untested codes, broken destination links, or low-contrast color selections.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">5. Governing Law &amp; Changes</h2>
        <p>
          We may update these terms periodically to reflect new features or legal requirements. Any updates take effect when posted with a revised &ldquo;Last updated&rdquo; date above.
        </p>
        <p className="text-slate-600">
          Editable jurisdiction clause: These terms are governed by the laws of {SITE_CONFIG.jurisdictionNote}.
        </p>
      </section>
    </article>
  );
}

export function DisclaimerPage() {
  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-8 text-sm sm:text-base text-slate-700 leading-relaxed">
      <LegalHeader
        title="Disclaimer"
        summary={`Important information about the scope of ${SITE_CONFIG.brandName}, third-party links, educational guides, and QR code usage.`}
      />

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">1. Educational &amp; Utility Purpose</h2>
        <p>
          All articles, print-size tables, troubleshooting notes, and deployment guides published on {SITE_CONFIG.brandName} are provided for general informational purposes only. They do not constitute legal, security, or professional engineering advice.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">2. Third-Party Links &amp; Scanned Destinations</h2>
        <p>
          QR codes can point to external websites, phone numbers, WhatsApp chats, email addresses, or Google Maps locations that we do not own or control. {SITE_CONFIG.brandName} does not endorse, verify, or assume responsibility for the accuracy, safety, or privacy practices of any external destination reached after scanning a QR code.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">3. Static QR Code Limitations</h2>
        <p>
          Because static QR codes embed their data directly, their content cannot be edited after downloading or printing. If a website address, phone number, or Wi-Fi password changes, you must generate and distribute a new QR code.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">4. Advertising Disclosure</h2>
        <p>
          Reserved advertising placements on this website are kept separate from QR generation controls and download actions. We do not guarantee approval or participation in any specific advertising network. Where third-party ads appear, the advertiser is responsible for the content of those advertisements.
        </p>
      </section>
    </article>
  );
}

interface CookiePolicyPageProps {
  cookieConsent: CookieConsentValue;
  onCookieChoice: (value: Exclude<CookieConsentValue, null>) => void;
}

export function CookiePolicyPage({ cookieConsent, onCookieChoice }: CookiePolicyPageProps) {
  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-8 text-sm sm:text-base text-slate-700 leading-relaxed">
      <LegalHeader
        title="Cookie Policy"
        summary={`Clear explanation of how browser storage and optional advertising cookies work on ${SITE_CONFIG.brandName}, with controls to update your choice.`}
      />

      {/* Interactive Preference Switch */}
      <section className="bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-4">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">Your current preference</h2>
          <p className="text-sm text-slate-600 mt-1">
            {cookieConsent === 'accepted'
              ? 'All cookies enabled (essential storage + optional advertising cookies when configured).'
              : cookieConsent === 'essential'
              ? 'Essential storage only (optional advertising cookies are disabled).'
              : 'No preference saved yet. Choose an option below.'}
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => onCookieChoice('essential')}
            className={`px-4 py-2 text-sm font-medium rounded-lg border transition-colors ${
              cookieConsent === 'essential'
                ? 'bg-slate-900 text-white border-slate-900'
                : 'bg-white text-slate-800 border-slate-300 hover:border-slate-500'
            }`}
          >
            Use Essential Only
          </button>
          <button
            type="button"
            onClick={() => onCookieChoice('accepted')}
            className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
              cookieConsent === 'accepted'
                ? 'bg-blue-700 text-white'
                : 'bg-white text-blue-700 border border-blue-300 hover:bg-blue-50'
            }`}
          >
            Accept All Cookies
          </button>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">1. Essential Browser Storage</h2>
        <p>
          We use a single browser <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">localStorage</code> entry (<code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">qr_smart_hub_cookie_consent</code>) strictly to remember your cookie banner preference so the banner does not reappear on every visit. We do not store QR payloads, Wi-Fi passwords, or uploaded images in cookies or persistent storage.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">2. Optional Advertising Cookies</h2>
        <p>
          When the site owner configures Google AdSense after approval and you select &ldquo;Accept All Cookies&rdquo;, Google and its partners may store cookies or use similar technologies to deliver and measure advertisements and prevent invalid click activity. If you select &ldquo;Essential Only&rdquo;, ad slot scripts inside this app remain inactive.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">3. Managing Cookies in Your Browser</h2>
        <p>
          You can also block or delete cookies directly through your web browser&apos;s privacy settings at any time. Blocking essential storage will simply cause the cookie notice to appear again when you revisit.
        </p>
      </section>
    </article>
  );
}
