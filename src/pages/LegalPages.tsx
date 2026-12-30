import { SITE_CONFIG } from '../config/siteConfig';
import {
  createCookiePreferences,
  type CookieConsentValue,
  type CookiePreferences,
} from '../utils/consentManager';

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
  const privacyEmail = SITE_CONFIG.privacyEmail;

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 py-10 sm:py-16 space-y-8 text-sm sm:text-base text-slate-700 leading-relaxed overflow-x-clip">
      <LegalHeader
        title="Privacy Policy"
        summary={`This Privacy Policy describes how ${SITE_CONFIG.brandName} handles information when you generate or scan QR codes, browse our pages, use cookie controls, or contact us by email.`}
      />

      <nav
        aria-label="Privacy Policy Sections"
        className="bg-slate-50 border border-slate-200 rounded-xl p-4 sm:p-5"
      >
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 mb-3">
          On this page
        </p>
        <ol className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm text-blue-700">
          <li>
            <a href="#information-we-collect" className="hover:underline underline-offset-2">
              1. Information We Collect
            </a>
          </li>
          <li>
            <a href="#how-we-use-information" className="hover:underline underline-offset-2">
              2. How We Use Information
            </a>
          </li>
          <li>
            <a href="#cookies" className="hover:underline underline-offset-2">
              3. Cookies
            </a>
          </li>
          <li>
            <a href="#google-adsense-and-advertising" className="hover:underline underline-offset-2">
              4. Google AdSense and Advertising
            </a>
          </li>
          <li>
            <a href="#third-party-services" className="hover:underline underline-offset-2">
              5. Third-Party Services
            </a>
          </li>
          <li>
            <a href="#data-security" className="hover:underline underline-offset-2">
              6. Data Security
            </a>
          </li>
          <li>
            <a href="#childrens-privacy" className="hover:underline underline-offset-2">
              7. Children&apos;s Privacy
            </a>
          </li>
          <li>
            <a href="#external-links" className="hover:underline underline-offset-2">
              8. External Links
            </a>
          </li>
          <li>
            <a href="#privacy-policy-updates" className="hover:underline underline-offset-2">
              9. Privacy Policy Updates
            </a>
          </li>
          <li>
            <a href="#contact-information" className="hover:underline underline-offset-2">
              10. Contact Information
            </a>
          </li>
        </ol>
      </nav>

      <section id="information-we-collect" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-bold text-slate-900">1. Information We Collect</h2>
        <p>
          {SITE_CONFIG.brandName} does not require user accounts, login credentials, or on-site contact forms. Below is an accurate summary of what is—and is not—processed when you use this website:
        </p>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong>QR Generator Content (Processed Locally):</strong> Website URLs, plain text, phone numbers, email addresses, Wi-Fi credentials, WhatsApp links, vCard details, and Google Maps links entered into the generator are processed entirely in your browser. They are not sent to or stored in an application database on our servers.
          </li>
          <li>
            <strong>Custom Logo Images (Processed Locally):</strong> Any logo image you add to the center of a QR code is read into browser memory using the browser&apos;s <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">FileReader</code> API solely to render your download and is never uploaded to our servers.
          </li>
          <li>
            <strong>Camera &amp; Uploaded Scan Images (Processed Locally):</strong> When you scan using your camera, the browser requests video-only permission (no audio). Video frames and uploaded images are decoded on your device using client-side JavaScript (<code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">jsQR</code>). No photos, video recordings, or decoded results are transmitted to our servers.
          </li>
          <li>
            <strong>Saved Cookie Preference:</strong> Your granular consent selection (<code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">essential</code>, <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">analytics</code>, and <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">advertising</code>) is stored locally in your browser under the <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">localStorage</code> key <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded break-all">qr_smart_hub_cookie_consent</code>.
          </li>
          <li>
            <strong>Emails You Send Us:</strong> If you email us directly, we receive your email address, message text, and any attachments or details you choose to include.
          </li>
          <li>
            <strong>Technical Hosting &amp; Third-Party Request Data:</strong> When your browser loads pages or embedded third-party services (such as Google Fonts, or Google Tag Manager / Google AdSense after you opt in), our hosting provider and those services may automatically receive standard HTTP request information such as your IP address, browser user agent, requested URL, referring page, and timestamp.
          </li>
        </ul>
      </section>

      <section id="how-we-use-information" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-bold text-slate-900">2. How We Use Information</h2>
        <p>Information processed through this website is used only for the following purposes:</p>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong>Providing the Tools:</strong> Local browser processing renders QR codes, decodes camera frames or uploaded images, and lets you copy or download results as PNG, JPG, or SVG files.
          </li>
          <li>
            <strong>Remembering Your Preference:</strong> The local <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded break-all">qr_smart_hub_cookie_consent</code> value prevents the cookie banner from reappearing on every visit and controls whether Google Tag Manager and Google AdSense scripts are loaded.
          </li>
          <li>
            <strong>Responding to Support Inquiries:</strong> Direct emails sent to our support or privacy address are used solely to respond to your question, bug report, or request.
          </li>
          <li>
            <strong>Site Delivery, Measurement &amp; Advertising:</strong> Standard technical request data may be used by our hosting provider to deliver pages and protect availability. Optional measurement and advertising scripts only load after you grant consent for their respective categories.
          </li>
        </ul>
        <p>
          Because we do not operate user accounts or store QR content on our servers, we do not build user profiles from QR code payloads or sell your personal information.
        </p>
      </section>

      <section id="cookies" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-bold text-slate-900">3. Cookies</h2>
        <p>
          Our own application code does not set first-party tracking cookies. It uses one browser <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">localStorage</code> entry (<code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded break-all">qr_smart_hub_cookie_consent</code>) to store your cookie choices. QR payloads, Wi-Fi passwords, vCards, and uploaded logos are never saved in cookies or persistent browser storage.
        </p>
        <p>
          Before you make a choice, Google Consent Mode v2 initializes all optional consent signals (<code className="font-mono text-xs bg-slate-100 px-1 py-0.5 rounded">analytics_storage</code>, <code className="font-mono text-xs bg-slate-100 px-1 py-0.5 rounded">ad_storage</code>, <code className="font-mono text-xs bg-slate-100 px-1 py-0.5 rounded">ad_user_data</code>, and <code className="font-mono text-xs bg-slate-100 px-1 py-0.5 rounded">ad_personalization</code>) to <code className="font-mono text-xs bg-slate-100 px-1 py-0.5 rounded">denied</code>. Neither Google Tag Manager (<code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">{SITE_CONFIG.gtmContainerId}</code>) nor Google AdSense (<code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">{SITE_CONFIG.adsensePublisherId}</code>) is loaded unless you enable its category in the cookie banner or preferences dialog.
        </p>
        <p>
          You can change or withdraw your selection at any time using &ldquo;Manage cookie preferences&rdquo; in the footer or via our{' '}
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
          . If you withdraw consent after optional scripts were loaded in the current session, reload the page to stop them from running.
        </p>
      </section>

      <section id="google-adsense-and-advertising" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-bold text-slate-900">4. Google AdSense and Advertising</h2>
        <p>
          This website includes a static <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">google-adsense-account</code> ownership verification meta tag and publishes an <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">ads.txt</code> file for publisher <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded break-all">{SITE_CONFIG.adsensePublisherId}</code>. The Google AdSense script (<code className="font-mono text-xs bg-slate-100 px-1 py-0.5 rounded">adsbygoogle.js</code>) and manual ad slot components only load after you grant Advertising consent.
        </p>
        <p>
          When Advertising consent is granted, third-party vendors, including Google, use cookies to serve ads based on a user&apos;s prior visits to this website or other websites. Google&apos;s use of advertising cookies enables it and its partners to serve ads to users based on their visit to this site and/or other sites on the Internet.
        </p>
        <p>
          You can opt out of personalized advertising by visiting{' '}
          <a
            href="https://adssettings.google.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-700 underline underline-offset-2"
          >
            Google Ads Settings
          </a>
          , manage third-party advertising cookies at{' '}
          <a
            href="https://www.aboutads.info/choices/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-700 underline underline-offset-2"
          >
            aboutads.info
          </a>
          , or review{' '}
          <a
            href="https://policies.google.com/technologies/ads"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-700 underline underline-offset-2"
          >
            how Google uses information from sites that use its services
          </a>
          .
        </p>
      </section>

      <section id="third-party-services" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-bold text-slate-900">5. Third-Party Services</h2>
        <p>
          The following third-party services and integrations are actually referenced in this project&apos;s code and configuration:
        </p>
        <div className="overflow-x-auto border border-slate-200 rounded-xl">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-900">
                <th className="py-3 px-4 font-semibold">Service</th>
                <th className="py-3 px-4 font-semibold">Actual Role on This Site</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              <tr>
                <td className="py-3 px-4 font-medium text-slate-900 align-top">Google AdSense</td>
                <td className="py-3 px-4 text-slate-700">
                  Verified via a static <code className="font-mono text-xs bg-slate-100 px-1 py-0.5 rounded">google-adsense-account</code> meta tag and <code className="font-mono text-xs bg-slate-100 px-1 py-0.5 rounded">ads.txt</code> (<code className="font-mono text-xs bg-slate-100 px-1 py-0.5 rounded">{SITE_CONFIG.adsensePublisherId}</code>). The AdSense script is loaded only after Advertising consent is granted.
                </td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium text-slate-900 align-top">Google Tag Manager</td>
                <td className="py-3 px-4 text-slate-700">
                  Container <code className="font-mono text-xs bg-slate-100 px-1 py-0.5 rounded">{SITE_CONFIG.gtmContainerId}</code> is loaded only after Analytics &amp; Measurement consent is granted. Any tags configured inside the external Tag Manager container are managed outside this codebase, so their specific settings cannot be listed here.
                </td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium text-slate-900 align-top">Google Fonts</td>
                <td className="py-3 px-4 text-slate-700">
                  Stylesheets and webfonts are loaded from <code className="font-mono text-xs bg-slate-100 px-1 py-0.5 rounded break-all">fonts.googleapis.com</code> and <code className="font-mono text-xs bg-slate-100 px-1 py-0.5 rounded break-all">fonts.gstatic.com</code> to display site typography.
                </td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium text-slate-900 align-top">Google Search Console</td>
                <td className="py-3 px-4 text-slate-700">
                  A static HTML <code className="font-mono text-xs bg-slate-100 px-1 py-0.5 rounded">google-site-verification</code> meta tag is used strictly to verify domain ownership. It does not run tracking scripts in visitor browsers.
                </td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium text-slate-900 align-top">Hosting Provider</td>
                <td className="py-3 px-4 text-slate-700">
                  Production routing is configured for Vercel (<code className="font-mono text-xs bg-slate-100 px-1 py-0.5 rounded">vercel.json</code>). Hosting providers may keep standard server logs (such as IP address, browser type, and timestamps) to serve pages and mitigate abuse; exact log retention periods are governed by the host.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          For Google&apos;s own data handling practices, please review the{' '}
          <a
            href="https://policies.google.com/privacy"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-700 underline underline-offset-2"
          >
            Google Privacy Policy
          </a>
          .
        </p>
      </section>

      <section id="data-security" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-bold text-slate-900">6. Data Security</h2>
        <p>
          We reduce exposure by designing the core QR generator and scanner tools to run locally in your web browser without user accounts, server-side message forms, or a database storing QR content.
        </p>
        <p>
          The application&apos;s Express server also sends standard HTTP headers (<code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">X-Content-Type-Options: nosniff</code> and <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">Referrer-Policy: strict-origin-when-cross-origin</code>), and the QR scanner blocks potentially unsafe link schemes (such as <code className="font-mono text-xs bg-slate-100 px-1 py-0.5 rounded">javascript:</code>, <code className="font-mono text-xs bg-slate-100 px-1 py-0.5 rounded">vbscript:</code>, <code className="font-mono text-xs bg-slate-100 px-1 py-0.5 rounded">data:</code>, and <code className="font-mono text-xs bg-slate-100 px-1 py-0.5 rounded">file:</code>) from becoming clickable links.
        </p>
        <p>
          Please remember that no method of transmitting or storing information over the internet—including email messages or third-party scripts—is completely immune to security risks. We do not claim any third-party security certifications or guarantee absolute security. Avoid emailing sensitive passwords, private keys, or financial information.
        </p>
      </section>

      <section id="childrens-privacy" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-bold text-slate-900">7. Children&apos;s Privacy</h2>
        <p>
          {SITE_CONFIG.brandName} is a general-purpose utility website and is not directed specifically to children under the age of 13 (or the minimum age required under applicable local law). We do not knowingly collect personal information from children through accounts, registrations, or on-site forms.
        </p>
        <p>
          If you are a parent or guardian and believe a child has provided personal information to us by email, please contact us at{' '}
          <a
            href={`mailto:${privacyEmail}`}
            className="text-blue-700 underline underline-offset-2 break-all"
          >
            {privacyEmail}
          </a>{' '}
          so we can review and delete that correspondence from our inbox.
        </p>
      </section>

      <section id="external-links" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-bold text-slate-900">8. External Links</h2>
        <p>
          This website includes links to external resources (such as Google Ads Settings, Google Privacy Policy, and aboutads.info), and QR codes created or scanned with our tools may contain links to third-party websites, WhatsApp chats, Google Maps locations, phone numbers, or email drafts that we do not own or operate.
        </p>
        <p>
          Always verify a scanned destination before opening it. Once you leave {SITE_CONFIG.brandName}, the privacy policies and security practices of the external website or service apply. We are not responsible for the content, availability, or privacy practices of third-party sites.
        </p>
      </section>

      <section id="privacy-policy-updates" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-bold text-slate-900">9. Privacy Policy Updates</h2>
        <p>
          We may update this Privacy Policy from time to time to reflect changes to our website tools, embedded third-party scripts, or legal obligations. Any revisions will be posted on this page (<code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">/privacy-policy</code>) with an updated &ldquo;Last updated&rdquo; date displayed at the top of the page.
        </p>
        <p>
          We encourage visitors to review this page periodically to stay informed about current practices.
        </p>
      </section>

      <section id="contact-information" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-bold text-slate-900">10. Contact Information</h2>
        <p>
          If you have questions about this Privacy Policy, your data rights under applicable laws in your region, or a request regarding emails you have sent us, please contact us directly:
        </p>
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 sm:p-6 space-y-2">
          <p className="text-slate-900">
            <span className="font-semibold">Website Operator:</span> {SITE_CONFIG.operatorName}
          </p>
          <p className="text-slate-900">
            <span className="font-semibold">Privacy Contact Email:</span>{' '}
            <a
              href={`mailto:${privacyEmail}`}
              className="text-blue-700 font-medium underline underline-offset-2 break-all"
            >
              {privacyEmail}
            </a>
          </p>
          <p className="text-sm text-slate-600 pt-1">
            You can also visit our{' '}
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/contact');
              }}
              className="text-blue-700 underline underline-offset-2"
            >
              Contact Us
            </a>{' '}
            page for general support details.
          </p>
        </div>
      </section>
    </article>
  );
}

export function TermsPage({ onNavigate }: LegalNavProps) {
  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-8 text-sm sm:text-base text-slate-700 leading-relaxed">
      <LegalHeader
        title="Terms and Conditions"
        summary={`Terms governing access to and use of the ${SITE_CONFIG.brandName} website, QR code generator, scanner tools, and educational guides.`}
      />

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">1. Acceptance of Terms</h2>
        <p>
          By accessing or using {SITE_CONFIG.brandName}, you agree to these Terms and Conditions and our{' '}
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
          You may use {SITE_CONFIG.brandName} for personal, educational, and commercial QR code creation and scanning. You remain solely responsible for the data you encode into QR codes and any custom logo images you upload. You agree not to use this service to create QR codes linked to illegal activity, phishing, malware, fraud, copyright infringement, or deceptive redirects.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">3. Intellectual Property</h2>
        <p>
          The website design, written guides, tutorials, and original source code are the property of {SITE_CONFIG.brandName}. Static QR code image files you generate from your own URLs, text, or contact information belong to you to use freely for personal or commercial projects.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">4. Service Availability &amp; Disclaimers</h2>
        <p>
          The website and its tools are provided &ldquo;as is&rdquo; and &ldquo;as available&rdquo; without warranties of any kind. While we follow QR encoding standards (ISO/IEC 18004), we do not guarantee uninterrupted uptime or compatibility with every third-party camera app or device model.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">5. Print Verification Responsibility</h2>
        <p>
          Always scan exported QR codes across multiple devices and physical test prints before committing to commercial printing, signage, or product packaging. {SITE_CONFIG.brandName} is not liable for printing costs or indirect losses resulting from untested codes, broken destination links, or low-contrast color choices.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">6. Changes to These Terms</h2>
        <p>
          We may update these terms as the website evolves or legal requirements change. Revised terms take effect when published with an updated &ldquo;Last updated&rdquo; date above. These terms are governed by the applicable laws of the jurisdiction in which the website operator resides, without regard to conflict-of-law principles.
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
        summary={`Important information about the scope of ${SITE_CONFIG.brandName}, third-party destinations, educational guides, and QR code limitations.`}
      />

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">1. Educational &amp; Utility Purpose</h2>
        <p>
          All tutorials, print-size tables, troubleshooting guides, and technical explanations published on {SITE_CONFIG.brandName} are provided for general informational purposes only. They do not constitute legal, cybersecurity, or professional print engineering advice.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">2. Third-Party Links &amp; Scanned Destinations</h2>
        <p>
          QR codes can point to external websites, phone numbers, WhatsApp chats, email drafts, or Google Maps locations that we do not own or control. {SITE_CONFIG.brandName} does not endorse, verify, or assume responsibility for the accuracy, safety, or privacy practices of any external destination opened after scanning a QR code.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">3. Static QR Code Limitations</h2>
        <p>
          Because static QR codes embed their data directly inside the symbol, their content cannot be modified after downloading or printing. If a website address, phone number, or Wi-Fi password changes, you must generate and distribute a new QR code.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">4. Advertising &amp; Sponsorship Notice</h2>
        <p>
          Advertising placements on this website are kept visually separate from QR generation controls, scanner actions, and download buttons. Where third-party advertisements are displayed by advertising partners such as Google AdSense, the respective advertiser is responsible for the content and claims of those advertisements.
        </p>
      </section>
    </article>
  );
}

interface CookiePolicyPageProps {
  cookieConsent: CookieConsentValue;
  onSavePreferences: (prefs: CookiePreferences) => void;
  onOpenPreferences: () => void;
}

export function CookiePolicyPage({
  cookieConsent,
  onSavePreferences,
  onOpenPreferences,
}: CookiePolicyPageProps) {
  const analyticsActive = Boolean(cookieConsent?.analytics);
  const advertisingActive = Boolean(cookieConsent?.advertising);

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 py-10 sm:py-16 space-y-8 text-sm sm:text-base text-slate-700 leading-relaxed overflow-x-clip">
      <LegalHeader
        title="Cookie Policy"
        summary={`Plain-language explanation of browser storage, optional analytics, and advertising cookies on ${SITE_CONFIG.brandName}, with controls to manage or withdraw your choice.`}
      />

      {/* Interactive Granular Preference Summary */}
      <section className="bg-slate-50 border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">Your current cookie preferences</h2>
          <p className="text-sm text-slate-600 mt-1">
            {cookieConsent === null
              ? 'No preference saved yet. Optional analytics and advertising scripts remain blocked until you choose below.'
              : `Last saved: ${cookieConsent.updatedAt ? new Date(cookieConsent.updatedAt).toLocaleDateString() : 'Default essential only'}`}
          </p>
        </div>

        <dl className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
          <div className="bg-white border border-slate-200 rounded-xl p-3.5">
            <dt className="text-xs font-medium text-slate-500">Essential Storage</dt>
            <dd className="mt-1 font-semibold text-emerald-800">Always Active</dd>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-3.5">
            <dt className="text-xs font-medium text-slate-500">Analytics (GTM)</dt>
            <dd className={`mt-1 font-semibold ${analyticsActive ? 'text-blue-800' : 'text-slate-700'}`}>
              {analyticsActive ? 'Allowed' : 'Blocked'}
            </dd>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-3.5">
            <dt className="text-xs font-medium text-slate-500">Advertising (AdSense)</dt>
            <dd className={`mt-1 font-semibold ${advertisingActive ? 'text-blue-800' : 'text-slate-700'}`}>
              {advertisingActive ? 'Allowed' : 'Blocked'}
            </dd>
          </div>
        </dl>

        <div className="flex flex-col sm:flex-row sm:flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => onSavePreferences(createCookiePreferences(false, false))}
            className="min-h-[44px] px-4 py-2 text-sm font-medium text-slate-800 bg-white border border-slate-300 hover:bg-slate-100 rounded-lg transition-colors"
          >
            Reject Non-Essential
          </button>
          <button
            type="button"
            onClick={onOpenPreferences}
            className="min-h-[44px] px-4 py-2 text-sm font-medium text-blue-800 bg-blue-50 border border-blue-200 hover:bg-blue-100 rounded-lg transition-colors"
          >
            Customize Preferences
          </button>
          <button
            type="button"
            onClick={() => onSavePreferences(createCookiePreferences(true, true))}
            className="min-h-[44px] px-4 py-2 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors"
          >
            Accept All
          </button>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">1. Essential Browser Storage</h2>
        <p>
          Essential storage remembers your cookie preference so the consent banner does not reappear on every page load. It uses one browser <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">localStorage</code> entry (<code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded break-all">qr_smart_hub_cookie_consent</code>). QR payloads, Wi-Fi passwords, vCards, and logo images are never saved in cookies or persistent storage.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">2. Optional Analytics &amp; Measurement</h2>
        <p>
          If you allow Analytics &amp; Measurement, the site updates Google Consent Mode v2 (<code className="font-mono text-xs bg-slate-100 px-1 py-0.5 rounded">analytics_storage: &apos;granted&apos;</code>) and loads Google Tag Manager (<code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">{SITE_CONFIG.gtmContainerId}</code>). Before consent is given, Google Tag Manager is not loaded and <code className="font-mono text-xs bg-slate-100 px-1 py-0.5 rounded">analytics_storage</code> defaults to <code className="font-mono text-xs bg-slate-100 px-1 py-0.5 rounded">denied</code>.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">3. Optional Advertising (Google AdSense)</h2>
        <p>
          If you allow Advertising, the site updates Google Consent Mode v2 (<code className="font-mono text-xs bg-slate-100 px-1 py-0.5 rounded">ad_storage</code>, <code className="font-mono text-xs bg-slate-100 px-1 py-0.5 rounded">ad_user_data</code>, and <code className="font-mono text-xs bg-slate-100 px-1 py-0.5 rounded">ad_personalization</code> set to <code className="font-mono text-xs bg-slate-100 px-1 py-0.5 rounded">granted</code>) and loads Google AdSense (<code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded break-all">{SITE_CONFIG.adsensePublisherId}</code>). Before consent is given, the AdSense script and ad slots are not loaded; only a static ownership verification meta tag and <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">ads.txt</code> are present.
        </p>
        <p>
          You can manage Google&apos;s personalized ad settings anytime at{' '}
          <a
            href="https://adssettings.google.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-700 underline underline-offset-2"
          >
            adssettings.google.com
          </a>
          .
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">4. Google Funding Choices &amp; Regional Notice</h2>
        <p>
          If you are serving Google AdSense ads to visitors in the EEA, UK, or Switzerland, Google requires a Google-certified Consent Management Platform (such as Google Funding Choices, configured inside your AdSense Privacy &amp; messaging dashboard). This website&apos;s built-in consent banner is designed to block optional scripts prior to consent and send Consent Mode v2 updates, and it will automatically defer to Google Funding Choices revocation controls when that script is enabled via your AdSense account—but it does not by itself substitute for a Google-certified CMP or constitute verified legal compliance with GDPR or any other law.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">5. Withdrawing Consent &amp; Browser Controls</h2>
        <p>
          When you disable a previously allowed category, the site updates Consent Mode v2 back to <code className="font-mono text-xs bg-slate-100 px-1 py-0.5 rounded">denied</code> and attempts to remove known Google cookies accessible on this domain. Please reload the page after withdrawing consent to stop any third-party scripts that were already loaded in the current tab. You can also inspect, block, or clear cookies anytime through your browser&apos;s privacy settings.
        </p>
      </section>
    </article>
  );
}
