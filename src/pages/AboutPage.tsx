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
          {SITE_CONFIG.brandName} is a browser-based utility built to make creating, customizing, testing, and scanning static QR codes fast, private, and free of account walls.
        </p>
      </header>

      <section className="space-y-4 text-slate-700 leading-relaxed">
        <h2 className="text-xl font-bold text-slate-900">Why we built {SITE_CONFIG.brandName}</h2>
        <p>
          Many QR code websites lock simple downloads behind sign-ups, place expiring redirect links between a printed sticker and the real destination, or restrict lossless SVG downloads to paid plans. {SITE_CONFIG.brandName} focuses on standard-compliant static QR codes that encode your data directly—so they remain readable for as long as the destination website, phone number, or email address remains active.
        </p>
        <p>
          Whether you are a local shop posting guest Wi-Fi instructions, a restaurant sharing a mobile menu, an organizer preparing event maps, or a professional printing vCard business cards, every generator and scanner tool runs directly inside your desktop or mobile browser.
        </p>
      </section>

      <section className="border-t border-slate-200 pt-8 space-y-4 text-slate-700 leading-relaxed">
        <h2 className="text-xl font-bold text-slate-900">Privacy-first technical design</h2>
        <ul className="space-y-3 list-disc pl-5">
          <li>
            <strong>Local QR code generation:</strong> Website URLs, text messages, phone numbers, email drafts, Wi-Fi passwords, WhatsApp links, vCards, and map queries are encoded entirely in your browser using JavaScript. We do not collect or store generated QR payloads in a database.
          </li>
          <li>
            <strong>Local logo processing:</strong> Any logo you upload for center placement is read locally in browser memory to composite your PNG, JPG, or SVG download and is never uploaded to our servers.
          </li>
          <li>
            <strong>Local camera &amp; image scanning:</strong> Camera frames and uploaded images are decoded directly on your device. Camera access only begins after you click to request permission in your browser, and stops immediately once a code is found or when you stop the camera.
          </li>
          <li>
            <strong>Standards &amp; verification:</strong> All QR symbols follow ISO/IEC 18004 error correction levels (L, M, Q, H), with built-in contrast warnings and automatic High error correction whenever a center logo is used.
          </li>
        </ul>
      </section>

      <section className="border-t border-slate-200 pt-8 space-y-4 text-slate-700 leading-relaxed">
        <h2 className="text-xl font-bold text-slate-900">Educational mission &amp; transparency</h2>
        <p>
          Beyond the generator and scanner tools, we publish original{' '}
          <a
            href="/guides"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/guides');
            }}
            className="text-blue-700 underline underline-offset-2"
          >
            QR Code Guides &amp; Tutorials
          </a>{' '}
          covering print sizing, static vs. dynamic trade-offs, Reed–Solomon error correction, and public QR phishing prevention. Every advertising area on this website is clearly separated from interactive controls and download buttons so visitors never encounter deceptive placements.
        </p>
        <p>
          You can review how browser storage, measurement tags, and advertising cookies are handled in our{' '}
          <a
            href="/privacy-policy"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/privacy-policy');
            }}
            className="text-blue-700 underline underline-offset-2"
          >
            Privacy Policy
          </a>{' '}
          and{' '}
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

      <section className="border-t border-slate-200 pt-8 space-y-4 text-slate-700 leading-relaxed">
        <h2 className="text-xl font-bold text-slate-900">
          Who runs {SITE_CONFIG.brandName}
        </h2>
        <p>
          {SITE_CONFIG.brandName} is operated by the {SITE_CONFIG.operatorName}.
          We build and maintain the generator, scanner, and guides on this
          site, and we read every message sent to our contact email.
        </p>
        <p>
          Contact us at{' '}
          <a
            href={`mailto:${SITE_CONFIG.contactEmail}`}
            className="font-medium text-blue-700 underline underline-offset-2 break-all"
          >
            {SITE_CONFIG.contactEmail}
          </a>
          .
        </p>
      </section>

      <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <p className="text-sm text-slate-700">
          Have feedback, found a bug, or want to request a guide topic?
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
