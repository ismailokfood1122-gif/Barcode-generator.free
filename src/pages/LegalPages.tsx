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
        summary={`How ${SITE_CONFIG.brandName} handles data when you generate QR codes, scan images or camera feeds, manage cookies, or email us.`}
      />

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">1. Local QR Code Processing</h2>
        <p>
          QR codes created on {SITE_CONFIG.brandName}—including website URLs, plain text messages, phone numbers, email addresses, Wi-Fi network credentials, WhatsApp links, vCard contact details, and Google Maps links—are generated entirely inside your web browser. We do not transmit, save, or sell the data you enter into the generator.
        </p>
        <p>
          Logo images uploaded for center placement are read locally into browser memory solely to render your PNG, JPG, or SVG download and are never uploaded to our servers.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">2. Camera Access &amp; Image Scanning</h2>
        <p>
          When you use the QR Code Scanner with a camera, your browser asks for permission before activating the video feed. Video frames and uploaded images are decoded locally on your device using client-side JavaScript. We do not record video, capture photos, or transmit scanned results to a remote database.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">3. Contact Email Information</h2>
        <p>
          When you email us at the contact address published on this site, we use the name, email address, subject, and message you send solely to respond to your inquiry. There is no contact form submission backend on this website; messages are sent from your own email app to our inbox. We do not sell contact inquiries or share them with advertisers.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">4. Google Tag Manager &amp; Measurement</h2>
        <p>
          {SITE_CONFIG.brandName} includes Google Tag Manager (<code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">{SITE_CONFIG.gtmContainerId}</code>) to manage site measurement and technical tag delivery. Google Consent Mode v2 defaults for advertising and analytics storage are set to denied before Tag Manager loads, and are only updated to granted if you choose Accept All in the cookie banner; choosing Essential Only keeps them denied. Tags loaded through Tag Manager (such as Google Analytics when configured) may collect standard non-sensitive usage metrics like page views, browser type, device category, and general referral sources to help improve performance and content quality.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">5. Cookies &amp; Google AdSense Advertising</h2>
        <p>
          We store your cookie preference locally in your browser so we can remember whether you accepted optional cookies or selected essential storage only.
        </p>
        <p>
          This website integrates Google AdSense (<code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">{SITE_CONFIG.adsensePublisherId}</code>). Third-party vendors, including Google, use cookies to serve ads based on a user&apos;s prior visits to this website or other websites. Google&apos;s use of advertising cookies enables it and its partners to serve ads to users based on their visit to this site and/or other sites on the Internet.
        </p>
        <p>
          You may opt out of personalized advertising by visiting{' '}
          <a
            href="https://adssettings.google.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-700 underline underline-offset-2"
          >
            Google Ads Settings
          </a>
          , or learn more about third-party advertising opt-outs at{' '}
          <a
            href="https://www.aboutads.info/choices/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-700 underline underline-offset-2"
          >
            aboutads.info
          </a>
          . For full details on storage and consent controls, see our{' '}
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
        <h2 className="text-xl font-bold text-slate-900">6. Server Logs &amp; Security</h2>
        <p>
          Our hosting provider (Vercel) may collect standard technical server logs such as IP address, requested URL, browser user agent, and timestamp to deliver pages reliably, prevent abuse, and maintain security.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">7. Your Privacy Choices &amp; Contact</h2>
        <p>
          Depending on your region (including under GDPR, UK GDPR, or CCPA/CPRA), you may have rights to access, correct, or delete personal information you have sent directly to us, or to object to certain cookie uses. Because {SITE_CONFIG.brandName} does not require accounts or store QR content on our servers, we maintain no user profiles.
        </p>
        <p>
          {SITE_CONFIG.brandName} is operated by the {SITE_CONFIG.operatorName}. To reach us with privacy questions, use our{' '}
          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/contact');
            }}
            className="text-blue-700 underline underline-offset-2"
          >
            Contact Us page
          </a>
          {SITE_CONFIG.contactEmail ? (
            <>
              {' '}or email{' '}
              <a href={`mailto:${SITE_CONFIG.contactEmail}`} className="text-blue-700 underline underline-offset-2">
                {SITE_CONFIG.contactEmail}
              </a>
            </>
          ) : null}
          .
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
          The website design, written guides, tutorials, and original source code are the property of the {SITE_CONFIG.operatorName}. Static QR code image files you generate from your own URLs, text, or contact information belong to you to use freely for personal or commercial projects.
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
          We may update these terms as the website evolves or legal requirements change. Revised terms take effect when published with an updated &ldquo;Last updated&rdquo; date above. These terms are governed by the applicable laws of the jurisdiction in which the website operator, the QR Smart Hub Team, resides, without regard to conflict-of-law principles. Questions about these terms can be emailed to Tiktokfistvarljani@gmail.com.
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
  onCookieChoice: (value: Exclude<CookieConsentValue, null>) => void;
}

export function CookiePolicyPage({ cookieConsent, onCookieChoice }: CookiePolicyPageProps) {
  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-8 text-sm sm:text-base text-slate-700 leading-relaxed">
      <LegalHeader
        title="Cookie Policy"
        summary={`Explanation of browser storage, measurement technologies, and advertising cookies on ${SITE_CONFIG.brandName}, with controls to manage your choice.`}
      />

      {/* Interactive Preference Switch */}
      <section className="bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-4">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">Your current preference</h2>
          <p className="text-sm text-slate-600 mt-1">
            {cookieConsent === 'accepted'
              ? 'All cookies accepted (essential storage plus optional measurement and advertising cookies).'
              : cookieConsent === 'essential'
              ? 'Essential storage only (manual ad unit components on this site remain inactive).'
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
          We use one browser <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">localStorage</code> entry (<code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">qr_smart_hub_cookie_consent</code>) strictly to remember your cookie banner selection so it does not reappear on every visit. QR payloads, Wi-Fi passwords, vCards, and logo images are never saved in cookies or persistent storage.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">2. Measurement &amp; Tag Management Cookies</h2>
        <p>
          Google Tag Manager (<code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">{SITE_CONFIG.gtmContainerId}</code>) is installed on this site to manage technical and analytics tags. Consent Mode v2 defaults keep analytics storage denied until you accept optional cookies. When analytics tags are active after consent, they may use first-party cookies to distinguish unique visits and understand which guides and tools are most helpful.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">3. Advertising Cookies (Google AdSense)</h2>
        <p>
          When ads are served by Google AdSense (<code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">{SITE_CONFIG.adsensePublisherId}</code>), Google and its partners may use cookies or similar identifiers to deliver, personalize, and measure advertisements and help prevent invalid click activity. You can manage Google&apos;s personalized ad settings anytime at{' '}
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
        <h2 className="text-xl font-bold text-slate-900">4. Browser-Level Cookie Controls</h2>
        <p>
          You can inspect, block, or clear cookies at any time through your web browser&apos;s privacy settings. Clearing local storage will simply reset your saved consent banner choice on your next visit.
        </p>
      </section>
    </article>
  );
}
