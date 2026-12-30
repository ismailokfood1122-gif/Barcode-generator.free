import { ArrowRight } from 'lucide-react';
import { QrGenerator } from '../components/QrGenerator';
import { AdSlot } from '../components/AdSlot';
import { SITE_CONFIG } from '../config/siteConfig';
import type { CookieConsentValue } from '../components/Layout';

interface HomePageProps {
  onNavigate: (path: string) => void;
  cookieConsent: CookieConsentValue;
}

const PRINT_DISTANCE_ROWS = [
  { useCase: 'Business card or badge', size: '2.0 × 2.0 cm (0.8 in)', distance: '15–20 cm (6–8 in)', format: 'SVG or 1024 px PNG' },
  { useCase: 'Table menu or flyer', size: '3.5 × 3.5 cm (1.4 in)', distance: '30–40 cm (12–16 in)', format: 'SVG or 1024 px PNG' },
  { useCase: 'Product packaging', size: '2.5 × 2.5 cm (1.0 in)', distance: '20–25 cm (8–10 in)', format: 'SVG (300 DPI print)' },
  { useCase: 'Window poster or wall sign', size: '10 × 10 cm (4.0 in)', distance: '1.0 m (3.3 ft)', format: 'SVG (lossless scaling)' },
  { useCase: 'Outdoor banner or billboard', size: '50 × 50 cm (20 in)', distance: '5.0 m (16 ft)', format: 'SVG (vector master)' },
];

export function HomePage({ onNavigate, cookieConsent }: HomePageProps) {
  return (
    <div className="pb-8">
      {/* Focused Hero Intro */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 sm:pt-14 pb-8">
        <div className="max-w-3xl">
          <h1 className="text-[clamp(2rem,4vw,3.15rem)] font-bold tracking-tight text-slate-900 leading-[1.12]">
            Create and scan QR codes right in your browser
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
            Generate static QR codes for websites, Wi-Fi networks, contacts, WhatsApp, email, phone numbers, and Google Maps. Customize colors, add your logo, and download high-resolution PNG, JPG, or SVG files with no sign-up required.
          </p>
        </div>
      </section>

      {/* Primary Interactive Tool: QR Code Generator */}
      <QrGenerator />

      {/* Clearly Separated Ad Slot (well below generator buttons) */}
      <div className="px-4 sm:px-6 mt-14">
        <AdSlot cookieConsent={cookieConsent} label="Advertisement" />
      </div>

      {/* Original Educational Content: How QR Codes Work */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 mt-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-7 space-y-5">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              How QR codes work and why static codes stay reliable
            </h2>
            <p className="text-base text-slate-700 leading-relaxed">
              A QR (Quick Response) code is a two-dimensional matrix barcode standardized under ISO/IEC 18004. Instead of encoding information only horizontally like a traditional retail barcode, a QR symbol stores characters in both horizontal and vertical directions inside a grid of dark and light squares called modules. Three large square finder patterns in the corners let a phone camera immediately determine orientation, tilt, and scale—even when scanned upside down or at an angle.
            </p>
            <p className="text-base text-slate-700 leading-relaxed">
              Every code created with QR Smart Hub is a <strong>static QR code</strong>. That means your actual URL, Wi-Fi credentials, phone number, or vCard contact details are encoded directly into the pattern itself rather than routed through a third-party redirect link. Because nothing relies on an external shortener database, static codes never expire, require no subscription, and continue working as long as the destination website or phone number remains active.
            </p>
            <p className="text-base text-slate-700 leading-relaxed">
              Before you print a batch of flyers, menus, or packaging, scan the exported file with at least two different phones (for example, one iOS device and one Android device). Print tests catch glare, low-contrast ink combinations, and overly small dimensions before they become costly mistakes.
            </p>
          </div>

          <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-7 space-y-5">
            <h3 className="text-lg font-semibold text-slate-900">
              Need to read a QR code instead?
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Our built-in browser scanner lets you point your device camera or upload a saved screenshot to inspect the encoded text and verify any web link before opening it.
            </p>
            <a
              href="/scanner"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/scanner');
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors"
            >
              <span>Open QR Code Scanner</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <div className="pt-5 border-t border-slate-200 space-y-3 text-sm text-slate-700">
              <p className="font-semibold text-slate-900">Supported formats at a glance</p>
              <ul className="space-y-2 text-sm text-slate-600">
                <li>01. Website URLs (http / https links)</li>
                <li>02. Plain text notes, instructions, and codes</li>
                <li>03. Click-to-call phone numbers</li>
                <li>04. Pre-addressed email drafts</li>
                <li>05. WPA, WEP, and open Wi-Fi credentials</li>
                <li>06. Direct WhatsApp chat links</li>
                <li>07. Contact cards in vCard 3.0 format</li>
                <li>08. Google Maps searches, coordinates, or links</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Recommended Print Size Table */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 mt-16">
        <div className="max-w-2xl mb-6">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Recommended QR code print sizes
          </h2>
          <p className="mt-2.5 text-base text-slate-600 leading-relaxed">
            A dependable guideline is the <strong>10:1 scanning ratio</strong>: the width of the printed QR code should be at least one-tenth of the expected scanning distance.
          </p>
        </div>

        <div className="overflow-x-auto border border-slate-200 rounded-xl">
          <table className="w-full text-left border-collapse text-sm">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="py-3.5 px-4 font-semibold text-slate-900">Common placement</th>
                <th className="py-3.5 px-4 font-semibold text-slate-900">Minimum printed size</th>
                <th className="py-3.5 px-4 font-semibold text-slate-900">Typical scan distance</th>
                <th className="py-3.5 px-4 font-semibold text-slate-900">Best download format</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              {PRINT_DISTANCE_ROWS.map((row) => (
                <tr key={row.useCase} className="hover:bg-slate-50/70">
                  <td className="py-3.5 px-4 font-medium text-slate-900">{row.useCase}</td>
                  <td className="py-3.5 px-4 text-slate-700 tabular-nums">{row.size}</td>
                  <td className="py-3.5 px-4 text-slate-700 tabular-nums">{row.distance}</td>
                  <td className="py-3.5 px-4 text-slate-600">{row.format}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Practical Design & Error Correction Guide */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 mt-16">
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mb-6">
          Best practices for reliable, scannable QR codes
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          <div className="space-y-3 border-t border-slate-200 pt-5">
            <h3 className="text-lg font-semibold text-slate-900">
              01. Keep strong dark-on-light contrast
            </h3>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Camera decoders identify QR modules by measuring brightness difference between the code pattern and its background. Always use a dark foreground color (such as charcoal, navy, or royal blue) on a bright, solid background (such as white or very pale slate). Inverted light-on-dark codes may fail on older scanning apps.
            </p>
          </div>

          <div className="space-y-3 border-t border-slate-200 pt-5">
            <h3 className="text-lg font-semibold text-slate-900">
              02. Preserve the quiet zone border
            </h3>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              The empty border surrounding the black squares—called the quiet zone—tells the scanner where the code ends and the rest of your poster begins. Avoid crowding text, borders, or photographs against the edge of the symbol. A border margin of 2 to 4 modules works well for most designs.
            </p>
          </div>

          <div className="space-y-3 border-t border-slate-200 pt-5">
            <h3 className="text-lg font-semibold text-slate-900">
              03. Choose error correction carefully when adding a logo
            </h3>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              QR codes use Reed–Solomon error correction so damaged or partially obscured codes can still decode cleanly. When you upload a center logo, QR Smart Hub automatically switches to Level H (up to 30% data recovery) and places a clean margin behind your image. Keep logos between 16% and 24% of total width for reliable scanning.
            </p>
          </div>

          <div className="space-y-3 border-t border-slate-200 pt-5">
            <h3 className="text-lg font-semibold text-slate-900">
              04. Choose SVG for print and PNG or JPG for screens
            </h3>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Download PNG when placing a QR code in websites, slide decks, emails, or social posts. Use JPG when an older design tool specifically requires JPEG files. Whenever sending artwork to a commercial printer, poster shop, or packaging designer, choose SVG so every square renders with razor-sharp vector edges at any physical size.
            </p>
          </div>
        </div>
      </section>

      {/* In-depth Guides & Tutorials Preview */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 mt-16">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-6">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              In-depth QR code guides &amp; tutorials
            </h2>
            <p className="mt-2 text-base text-slate-600 leading-relaxed">
              Practical reference articles covering static vs. dynamic architecture, print production, error correction, and public scanning safety.
            </p>
          </div>
          <a
            href="/guides"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/guides');
            }}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-700 hover:text-blue-900 whitespace-nowrap shrink-0"
          >
            <span>Browse all guides</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: 'Static vs. Dynamic QR Codes',
              summary: 'Compare permanence, privacy, editing flexibility, and why static codes stay dependable long after printing.',
              href: '/guides',
            },
            {
              title: 'Print-Ready Design Checklist',
              summary: 'Learn when to export SVG vs. PNG, how to avoid glossy glare, and how the 10:1 scanning distance ratio works.',
              href: '/guides',
            },
            {
              title: 'Common Use-Case Walkthroughs',
              summary: 'Step-by-step setups for guest Wi-Fi cards, vCard business cards, WhatsApp support, menus, and map pins.',
              href: '/guides',
            },
          ].map((guide) => (
            <a
              key={guide.title}
              href={guide.href}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(guide.href);
              }}
              className="group bg-white border border-slate-200 hover:border-blue-400 rounded-xl p-6 transition-colors flex flex-col justify-between gap-4"
            >
              <div className="space-y-2">
                <h3 className="text-base font-semibold text-slate-900 group-hover:text-blue-700 transition-colors">
                  {guide.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {guide.summary}
                </p>
              </div>
              <span className="inline-flex items-center gap-1 text-sm font-medium text-blue-700">
                <span>Read guide</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* About the Website & Operator Transparency Section (verified project info only) */}
      <section
        id="about-website"
        aria-labelledby="about-website-heading"
        className="max-w-6xl mx-auto px-4 sm:px-6 mt-16"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start border-t border-slate-200 pt-12">
          <div className="lg:col-span-7 space-y-4">
            <h2
              id="about-website-heading"
              className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900"
            >
              About {SITE_CONFIG.brandName}
            </h2>
            <p className="text-base text-slate-700 leading-relaxed">
              {SITE_CONFIG.brandName} is a free, browser-based utility website created to help individuals and businesses generate, customize, and scan static QR codes without sign-ups, subscriptions, or server-side storage of QR content.
            </p>
            <p className="text-base text-slate-700 leading-relaxed">
              Every tool on this website runs directly inside your desktop or mobile web browser so your encoded links, Wi-Fi details, contact cards, and uploaded logo images stay on your device:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base text-slate-700 leading-relaxed">
              <li>
                <strong>QR Code Generator:</strong> Build static QR codes for URLs, plain text, phone numbers, email drafts, Wi-Fi networks, WhatsApp links, vCard 3.0 contacts, and Google Maps links—with color controls, optional center logos, automatic Level H error correction, and PNG, JPG, or SVG downloads.
              </li>
              <li>
                <strong>QR Code Scanner:</strong> Decode QR codes from your device camera or uploaded image files locally in your browser, with link-scheme safety checks before opening external addresses.
              </li>
              <li>
                <strong>Guides &amp; Reference Pages:</strong> Practical tutorials covering static vs. dynamic QR codes, print sizing, error correction, safe scanning, plus FAQ and Help &amp; Support documentation.
              </li>
            </ul>
            <div className="pt-2 flex flex-col sm:flex-row sm:flex-wrap gap-3">
              <a
                href="/about"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/about');
                }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap"
              >
                <span>About Us</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
              <a
                href="/contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/contact');
                }}
                className="w-full sm:w-auto inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 text-sm font-medium text-slate-800 bg-white border border-slate-300 hover:border-blue-600 hover:text-blue-700 rounded-lg transition-colors whitespace-nowrap"
              >
                Contact Us
              </a>
            </div>
          </div>

          <aside
            aria-labelledby="website-owner-heading"
            className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-2xl p-5 sm:p-7 space-y-5"
          >
            <div>
              <h3
                id="website-owner-heading"
                className="text-lg font-semibold text-slate-900"
              >
                Website Operator &amp; Transparency
              </h3>
              <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                Verified publishing and contact details for this site.
              </p>
            </div>

            <dl className="divide-y divide-slate-200 text-sm">
              <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-4">
                <dt className="text-slate-500 shrink-0">Operator</dt>
                <dd className="font-medium text-slate-900 sm:text-right">
                  {SITE_CONFIG.operatorName}
                </dd>
              </div>
              <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-4">
                <dt className="text-slate-500 shrink-0">Website</dt>
                <dd className="font-medium text-slate-900 sm:text-right break-all">
                  {SITE_CONFIG.siteUrl.replace(/^https?:\/\//, '')}
                </dd>
              </div>
              <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-4">
                <dt className="text-slate-500 shrink-0">Support email</dt>
                <dd className="sm:text-right">
                  <a
                    href={`mailto:${SITE_CONFIG.contactEmail}`}
                    className="font-medium text-blue-700 hover:text-blue-900 underline underline-offset-2 break-all"
                  >
                    {SITE_CONFIG.contactEmail}
                  </a>
                </dd>
              </div>
              <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-4">
                <dt className="text-slate-500 shrink-0">Privacy email</dt>
                <dd className="sm:text-right">
                  <a
                    href={`mailto:${SITE_CONFIG.privacyEmail}`}
                    className="font-medium text-blue-700 hover:text-blue-900 underline underline-offset-2 break-all"
                  >
                    {SITE_CONFIG.privacyEmail}
                  </a>
                </dd>
              </div>
              <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-4">
                <dt className="text-slate-500 shrink-0">Tool processing</dt>
                <dd className="font-medium text-slate-900 sm:text-right">
                  Local in your browser
                </dd>
              </div>
              <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-4">
                <dt className="text-slate-500 shrink-0">Last updated</dt>
                <dd className="font-medium text-slate-900 sm:text-right">
                  {SITE_CONFIG.lastUpdated}
                </dd>
              </div>
            </dl>

            <div className="pt-1 flex flex-wrap gap-x-4 gap-y-2 text-xs text-slate-600">
              <a
                href="/privacy-policy"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/privacy-policy');
                }}
                className="text-blue-700 underline underline-offset-2 hover:text-blue-900"
              >
                Privacy Policy
              </a>
              <a
                href="/cookie-policy"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/cookie-policy');
                }}
                className="text-blue-700 underline underline-offset-2 hover:text-blue-900"
              >
                Cookie Policy
              </a>
              <a
                href="/terms"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/terms');
                }}
                className="text-blue-700 underline underline-offset-2 hover:text-blue-900"
              >
                Terms &amp; Conditions
              </a>
            </div>
          </aside>
        </div>
      </section>

      {/* Bottom Ad Slot (renders only when a live unit ID is configured) */}
      <div className="px-4 sm:px-6 mt-14">
        <AdSlot cookieConsent={cookieConsent} label="Advertisement" />
      </div>

      {/* Helpful Links Row */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 mt-8">
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              Need step-by-step instructions or troubleshooting help?
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 max-w-xl">
              Explore our Help &amp; Support guide for print checklists and camera permission tips, or browse frequently asked questions.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href="/faq"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/faq');
              }}
              className="px-4 py-2.5 text-sm font-medium text-slate-800 bg-white border border-slate-300 hover:border-blue-600 hover:text-blue-700 rounded-lg transition-colors whitespace-nowrap"
            >
              Read FAQ
            </a>
            <a
              href="/help"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/help');
              }}
              className="px-4 py-2.5 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap"
            >
              Help &amp; Support
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
