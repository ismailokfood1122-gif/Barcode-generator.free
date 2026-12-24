import { SITE_CONFIG } from '../config/siteConfig';

interface AboutPageProps {
  onNavigate: (path: string) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-10">
      <header className="space-y-4">
        <h1 className="text-[clamp(2rem,3.6vw,2.75rem)] font-bold tracking-tight text-slate-900 leading-[1.15]">
          About {SITE_CONFIG.brandName}
        </h1>
        <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
          {SITE_CONFIG.brandName} is a straightforward, browser-based utility built for creating and scanning static QR codes without sign-ups, subscriptions, or unnecessary complexity.
        </p>
      </header>

      <section className="space-y-4 text-slate-700 leading-relaxed">
        <h2 className="text-xl font-bold text-slate-900">Why we built this tool</h2>
        <p>
          Many QR code websites lock simple downloads behind account creation, place expiring redirect links between your printed code and your real website, or restrict crisp SVG exports to paid tiers. {SITE_CONFIG.brandName} focuses on the core essentials: standard-compliant static QR codes that encode your data directly and remain scannable as long as your destination link or contact information stays active.
        </p>
        <p>
          Whether you are a small shop printing a guest Wi-Fi sign, a restaurant formatting a menu link, a student organizing event posters, or an office preparing business cards with vCard details, everything runs quickly in your web browser on desktop and mobile devices.
        </p>
      </section>

      <section className="border-t border-slate-200 pt-8 space-y-4 text-slate-700 leading-relaxed">
        <h2 className="text-xl font-bold text-slate-900">How your data is handled</h2>
        <ul className="space-y-3 list-disc pl-5">
          <li>
            <strong>Local QR generation:</strong> Text, URLs, phone numbers, email drafts, Wi-Fi passwords, WhatsApp messages, vCards, and map coordinates are turned into QR symbols directly inside your browser using JavaScript. We do not store or log generated QR payloads on a database.
          </li>
          <li>
            <strong>Local logo processing:</strong> If you place a logo at the center of a QR code, the file is read in your browser memory and composited onto your exported PNG, JPG, or SVG download. It is never uploaded to our servers.
          </li>
          <li>
            <strong>Local camera &amp; image scanning:</strong> Camera frames and uploaded images are decoded directly on your device. Camera access only begins after you explicitly grant permission through your browser.
          </li>
        </ul>
      </section>

      <section className="border-t border-slate-200 pt-8 space-y-4 text-slate-700 leading-relaxed">
        <h2 className="text-xl font-bold text-slate-900">Transparency &amp; support</h2>
        <p>
          We maintain clear documentation covering how QR codes work, recommended print dimensions, safe scanning habits, and accurate privacy and cookie disclosures. To help keep this site free to use, we reserve clearly labeled advertising spaces separated from interactive buttons and generator tools.
        </p>
        <p className="text-sm text-slate-600">
          Site publisher details (editable in <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">src/config/siteConfig.ts</code>): {SITE_CONFIG.legalEntityNote}. Contact: <span className="font-medium text-slate-800">{SITE_CONFIG.contactEmail}</span>.
        </p>
      </section>

      <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <p className="text-sm text-slate-700">
          Have a question, bug report, or suggestion for improving {SITE_CONFIG.brandName}?
        </p>
        <a
          href="/contact"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/contact');
          }}
          className="px-4 py-2.5 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap shrink-0 text-center"
        >
          Contact Us
        </a>
      </div>
    </article>
  );
}
