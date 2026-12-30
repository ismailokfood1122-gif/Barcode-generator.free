import { ArrowRight, ChevronDown } from 'lucide-react';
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

const QR_TYPE_EXAMPLES = [
  {
    name: 'Website URL',
    description: 'Opens a web page directly when scanned, without typing long addresses.',
    example: 'Restaurant menus, product manuals, event registrations, or portfolio pages.',
  },
  {
    name: 'Plain Text',
    description: 'Displays a short offline message or code directly on the viewer’s screen.',
    example: 'Serial numbers, shelf labels, locker instructions, or event check-in notes.',
  },
  {
    name: 'Wi-Fi Network',
    description: 'Lets guests join a WPA, WEP, or open network without manually typing the password.',
    example: 'Café table tents, hotel welcome cards, home guest rooms, or office lobbies.',
  },
  {
    name: 'Contact Card (vCard 3.0)',
    description: 'Prompts phones to save a name, organization, phone number, email, and website.',
    example: 'Printed business cards, conference badges, or realtor open-house flyers.',
  },
  {
    name: 'WhatsApp Chat',
    description: 'Starts a WhatsApp message to a phone number with an optional pre-filled line.',
    example: 'Customer support counters, delivery stickers, or quick booking inquiries.',
  },
  {
    name: 'Email Draft',
    description: 'Opens the visitor’s email app with the recipient, subject, and starter text filled in.',
    example: 'Feedback cards, quote requests, warranty claims, or newsletter sign-up flyers.',
  },
  {
    name: 'Phone Number',
    description: 'Triggers a ready-to-dial call link using standard international numbering.',
    example: 'Storefront hours signs, service vans, roadside stickers, or appointment cards.',
  },
  {
    name: 'Google Maps Location',
    description: 'Points directly to a place search, latitude/longitude coordinates, or Maps link.',
    example: 'Wedding invitations, trailhead markers, warehouse entrances, or pop-up markets.',
  },
];

const EXPORT_FORMAT_ROWS = [
  {
    format: 'PNG',
    type: 'Raster (lossless)',
    transparency: 'Supports solid or transparent-friendly backgrounds',
    bestFor: 'Websites, slide decks, email signatures, digital menus, and social posts.',
    watchOut: 'Enlarging a small PNG past its pixel dimensions can soften edges.',
  },
  {
    format: 'JPG',
    type: 'Raster (compressed)',
    transparency: 'Always solid background (no transparency)',
    bestFor: 'Older office documents, image portals, or forms that strictly require JPEG.',
    watchOut: 'Heavy re-saving introduces compression artifacts around crisp square corners.',
  },
  {
    format: 'SVG',
    type: 'Vector (math paths)',
    transparency: 'Scales cleanly onto print layouts',
    bestFor: 'Business cards, brochures, product packaging, vinyl decals, and large banners.',
    watchOut: 'Check that your printer or design app accepts SVG before sending artwork.',
  },
];

const HOME_FAQS = [
  {
    question: 'Do QR codes created on QR Smart Hub expire?',
    answer:
      'No. Every code generated here is a static QR code, meaning the actual URL, phone number, text, or Wi-Fi data is written directly into the grid. Because no redirect server is involved, the code keeps working for as long as the destination link or phone number remains active.',
  },
  {
    question: 'Do I need an account or payment to download SVG files?',
    answer:
      'No sign-up, account, or subscription is required. PNG, JPG, and lossless vector SVG downloads are available right inside the generator tool for both personal and commercial use.',
  },
  {
    question: 'Can I edit a static QR code after printing it?',
    answer:
      'No. Static codes cannot be changed once printed because the data itself forms the pattern. Always double-check spelling, test links on both iOS and Android devices, and keep a copy of the destination URL active.',
  },
  {
    question: 'Will adding a logo stop my QR code from scanning?',
    answer:
      'Not if sized sensibly. QR Smart Hub automatically enables Level H error correction (up to 30% data recovery) when a center logo is added. Keep your logo modest in size, preserve the outer quiet-zone margin, and test-scan the final export before printing.',
  },
  {
    question: 'Are my Wi-Fi passwords, vCards, or logos uploaded to a server?',
    answer:
      'No. QR code generation, logo placement, and camera or image scanning run locally in your web browser. Your encoded payloads and uploaded images are not sent to or stored in an application database on our servers.',
  },
  {
    question: 'Why did my printed QR code scan slowly or fail?',
    answer:
      'The most common causes are low contrast (such as pastel dots or light-on-dark colors), missing border space around the squares, glossy laminate glare, or printing too small for the viewing distance. Try dark foreground ink on a white background, matte paper, and the 10:1 size-to-distance guideline.',
  },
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

      {/* 1. What QR Codes Are */}
      <section id="what-are-qr-codes" className="max-w-6xl mx-auto px-4 sm:px-6 mt-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-7 space-y-5">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              What QR codes are and why static codes stay reliable
            </h2>
            <p className="text-base text-slate-700 leading-relaxed">
              A QR (Quick Response) code is a two-dimensional matrix barcode standardized under ISO/IEC 18004. Unlike a classic striped retail barcode that only stores data left to right, a QR symbol encodes characters both horizontally and vertically inside a grid of dark and light squares called modules. Three prominent corner finder squares help a phone camera detect orientation, tilt, and scale immediately—even upside down or at an angle.
            </p>
            <p className="text-base text-slate-700 leading-relaxed">
              Every code created with QR Smart Hub is a <strong>static QR code</strong>. Your actual URL, Wi-Fi network credentials, phone number, or vCard contact details are encoded directly into the pattern instead of routed through a third-party redirect link. Because nothing depends on an external shortener database, static codes never expire and require no subscription to keep working.
            </p>
            <p className="text-base text-slate-700 leading-relaxed">
              QR symbols also include built-in Reed–Solomon error correction, allowing a camera to reconstruct missing data if a printed sticker gets slightly scuffed or has a modest logo placed in the center.
            </p>
          </div>

          <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-7 space-y-4">
            <h3 className="text-lg font-semibold text-slate-900">
              Quick links to tools &amp; guides
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Ready to test an existing QR code or learn print best practices? Jump directly to the relevant page below.
            </p>
            <a
              href="/scanner"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/scanner');
              }}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors"
            >
              <span>Open QR Code Scanner</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>

            <ul className="pt-4 border-t border-slate-200 space-y-2.5 text-sm">
              <li>
                <a href="#how-to-generate" className="text-blue-700 hover:text-blue-900 underline underline-offset-2">
                  How to generate a QR code
                </a>
              </li>
              <li>
                <a href="#how-to-scan" className="text-blue-700 hover:text-blue-900 underline underline-offset-2">
                  How to scan a QR code
                </a>
              </li>
              <li>
                <a href="#qr-types" className="text-blue-700 hover:text-blue-900 underline underline-offset-2">
                  QR code types &amp; practical uses
                </a>
              </li>
              <li>
                <a href="#download-formats" className="text-blue-700 hover:text-blue-900 underline underline-offset-2">
                  PNG, JPG, and SVG formats compared
                </a>
              </li>
              <li>
                <a href="#safety-privacy" className="text-blue-700 hover:text-blue-900 underline underline-offset-2">
                  QR code safety &amp; privacy tips
                </a>
              </li>
              <li>
                <a href="#home-faq" className="text-blue-700 hover:text-blue-900 underline underline-offset-2">
                  Frequently asked questions
                </a>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* 2. How to Generate QR Codes */}
      <section id="how-to-generate" className="max-w-6xl mx-auto px-4 sm:px-6 mt-16 scroll-mt-24">
        <div className="max-w-2xl mb-6">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            How to generate a QR code
          </h2>
          <p className="mt-2.5 text-base text-slate-600 leading-relaxed">
            Creating a scannable static code in the generator above takes less than a minute. Follow these four steps for clean results on screens and in print.
          </p>
        </div>

        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            {
              step: 'Step 1',
              title: 'Choose your QR type',
              text: 'Select a tab such as URL, Wi-Fi, vCard, WhatsApp, Email, Phone, Text, or Google Maps so phones interpret the action accurately.',
            },
            {
              step: 'Step 2',
              title: 'Enter accurate details',
              text: 'Include https:// on web links and country codes on phone numbers (for example, +1 555 019 2834). Shorter inputs produce simpler, faster-scanning grids.',
            },
            {
              step: 'Step 3',
              title: 'Style with high contrast',
              text: 'Pick a dark foreground color over a bright solid background, preserve a clean quiet-zone margin, and keep any optional center logo compact.',
            },
            {
              step: 'Step 4',
              title: 'Download and test-scan',
              text: 'Export PNG or JPG for digital use or SVG for printing. Scan the finished image on two different phones before publishing or ordering prints.',
            },
          ].map((item) => (
            <li
              key={item.step}
              className="bg-white border border-slate-200 rounded-xl p-5 space-y-2"
            >
              <p className="text-xs font-semibold uppercase tracking-wide text-blue-700">
                {item.step}
              </p>
              <h3 className="text-base font-semibold text-slate-900">{item.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{item.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* 3. How to Scan QR Codes */}
      <section id="how-to-scan" className="max-w-6xl mx-auto px-4 sm:px-6 mt-16 scroll-mt-24">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-6">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              How to scan a QR code
            </h2>
            <p className="mt-2.5 text-base text-slate-600 leading-relaxed">
              Most modern iPhones and Android phones decode QR codes right inside their built-in camera app. If you are on a laptop or want to inspect a saved screenshot safely first, use our browser scanner.
            </p>
          </div>
          <a
            href="/scanner"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/scanner');
            }}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-700 hover:text-blue-900 whitespace-nowrap shrink-0"
          >
            <span>Launch QR Scanner</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 space-y-3">
            <h3 className="text-lg font-semibold text-slate-900">Scanning with your device camera</h3>
            <ol className="list-decimal pl-5 space-y-2 text-sm text-slate-700 leading-relaxed">
              <li>Open the{' '}
                <a
                  href="/scanner"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/scanner');
                  }}
                  className="text-blue-700 underline underline-offset-2"
                >
                  QR Code Scanner
                </a>{' '}
                and choose the <strong>Use Camera</strong> tab.
              </li>
              <li>Click <strong>Allow Camera &amp; Scan</strong> when prompted by your browser (video only; no audio is requested).</li>
              <li>Hold the QR code steady inside the corner frame in even lighting so glare does not wash out the squares.</li>
              <li>Review the decoded text or web address carefully before clicking <strong>Copy Result</strong> or <strong>Open Link</strong>.</li>
            </ol>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 space-y-3">
            <h3 className="text-lg font-semibold text-slate-900">Scanning a saved image or screenshot</h3>
            <ol className="list-decimal pl-5 space-y-2 text-sm text-slate-700 leading-relaxed">
              <li>Switch to the <strong>Upload Image</strong> tab on the scanner page.</li>
              <li>Select or drag in a PNG, JPG, WebP, or GIF image (up to 15 MB) containing a sharp, uncropped QR code.</li>
              <li>The image is decoded locally inside your browser without uploading the file to a server.</li>
              <li>If a photo fails to decode, crop closer to the code while leaving a thin blank border around its outer edge and retry.</li>
            </ol>
          </div>
        </div>
      </section>

      {/* 4. QR Code Types & Practical Uses */}
      <section id="qr-types" className="max-w-6xl mx-auto px-4 sm:px-6 mt-16 scroll-mt-24">
        <div className="max-w-2xl mb-6">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            QR code types and practical uses
          </h2>
          <p className="mt-2.5 text-base text-slate-600 leading-relaxed">
            Choosing the matching format gives people a faster, cleaner prompt on their phone. Here are all eight formats supported by QR Smart Hub and everyday examples of where each works well.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {QR_TYPE_EXAMPLES.map((item) => (
            <div
              key={item.name}
              className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col gap-2"
            >
              <h3 className="text-base font-semibold text-slate-900">{item.name}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
              <p className="mt-auto pt-2 border-t border-slate-100 text-xs text-slate-500 leading-relaxed">
                <strong className="text-slate-700">Example:</strong> {item.example}
              </p>
            </div>
          ))}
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
              04. Run a real-world print test before large runs
            </h3>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Print one sample at final size on the actual paper stock or sticker material before ordering hundreds of copies. Check it under normal room lighting, on curved packaging if applicable, and with both an iPhone and an Android device to catch glare or ink spread early.
            </p>
          </div>
        </div>
      </section>

      {/* 5. PNG, JPG, and SVG Download Formats */}
      <section id="download-formats" className="max-w-6xl mx-auto px-4 sm:px-6 mt-16 scroll-mt-24">
        <div className="max-w-2xl mb-6">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            PNG, JPG, and SVG download formats explained
          </h2>
          <p className="mt-2.5 text-base text-slate-600 leading-relaxed">
            Picking the right export format keeps every square edge crisp whether your QR code lives on a website or on a roadside banner.
          </p>
        </div>

        <div className="overflow-x-auto border border-slate-200 rounded-xl">
          <table className="w-full text-left border-collapse text-sm">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="py-3.5 px-4 font-semibold text-slate-900">Format</th>
                <th className="py-3.5 px-4 font-semibold text-slate-900">Image type</th>
                <th className="py-3.5 px-4 font-semibold text-slate-900">Background</th>
                <th className="py-3.5 px-4 font-semibold text-slate-900">Best for</th>
                <th className="py-3.5 px-4 font-semibold text-slate-900">Good to know</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              {EXPORT_FORMAT_ROWS.map((row) => (
                <tr key={row.format} className="hover:bg-slate-50/70">
                  <td className="py-3.5 px-4 font-semibold text-slate-900 align-top">{row.format}</td>
                  <td className="py-3.5 px-4 text-slate-700 align-top whitespace-nowrap">{row.type}</td>
                  <td className="py-3.5 px-4 text-slate-600 align-top">{row.transparency}</td>
                  <td className="py-3.5 px-4 text-slate-700 align-top">{row.bestFor}</td>
                  <td className="py-3.5 px-4 text-slate-600 align-top">{row.watchOut}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 6. QR Code Safety & Privacy Tips */}
      <section id="safety-privacy" className="max-w-6xl mx-auto px-4 sm:px-6 mt-16 scroll-mt-24">
        <div className="max-w-2xl mb-6">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            QR code safety and privacy tips
          </h2>
          <p className="mt-2.5 text-base text-slate-600 leading-relaxed">
            QR codes are convenient, but they hide the actual web address until scanned. A few simple habits protect both the people scanning your codes and your own device.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 space-y-3">
            <h3 className="text-base font-semibold text-slate-900">When scanning public QR codes</h3>
            <ul className="list-disc pl-5 space-y-2 text-sm text-slate-700 leading-relaxed">
              <li><strong>Check the domain first:</strong> Before tapping a link, verify the full website domain and confirm it matches the business you expect (watch for lookalike spellings).</li>
              <li><strong>Watch for pasted stickers:</strong> On parking meters, menus, or payment signs, inspect whether a loose sticker was placed on top of the original print.</li>
              <li><strong>Be cautious with logins &amp; payments:</strong> Never enter banking passwords or card numbers on an unfamiliar page reached through an unexpected flyer or message.</li>
              <li><strong>Use safe previewing:</strong> QR Smart Hub&apos;s{' '}
                <a
                  href="/scanner"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/scanner');
                  }}
                  className="text-blue-700 underline underline-offset-2"
                >
                  scanner
                </a>{' '}
                only makes standard <code className="font-mono text-xs bg-white px-1 py-0.5 border border-slate-200 rounded">http:</code>, <code className="font-mono text-xs bg-white px-1 py-0.5 border border-slate-200 rounded">https:</code>, <code className="font-mono text-xs bg-white px-1 py-0.5 border border-slate-200 rounded">mailto:</code>, and <code className="font-mono text-xs bg-white px-1 py-0.5 border border-slate-200 rounded">tel:</code> addresses clickable, blocking risky schemes like <code className="font-mono text-xs bg-white px-1 py-0.5 border border-slate-200 rounded">javascript:</code> or <code className="font-mono text-xs bg-white px-1 py-0.5 border border-slate-200 rounded">data:</code>.
              </li>
            </ul>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 space-y-3">
            <h3 className="text-base font-semibold text-slate-900">When creating &amp; sharing codes</h3>
            <ul className="list-disc pl-5 space-y-2 text-sm text-slate-700 leading-relaxed">
              <li><strong>Use guest Wi-Fi networks:</strong> If you print a Wi-Fi QR code for visitors, point it to a separate guest network rather than your primary home or office password.</li>
              <li><strong>Link to HTTPS pages:</strong> Always use <code className="font-mono text-xs bg-white px-1 py-0.5 border border-slate-200 rounded">https://</code> URLs so visitors get an encrypted connection to your website.</li>
              <li><strong>Share only necessary details:</strong> In public vCards, omit sensitive home addresses or private numbers you do not want widely copied.</li>
              <li><strong>Local browser privacy:</strong> QR content and logos stay on your device during generation. Read our{' '}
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
                for exact details on local processing, cookies, and optional third-party services.
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* 7. Frequently Asked Questions */}
      <section id="home-faq" className="max-w-6xl mx-auto px-4 sm:px-6 mt-16 scroll-mt-24">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-6">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Frequently asked questions
            </h2>
            <p className="mt-2 text-base text-slate-600 leading-relaxed">
              Quick answers about static QR codes, download formats, logos, privacy, and scanning reliability.
            </p>
          </div>
          <a
            href="/faq"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/faq');
            }}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-700 hover:text-blue-900 whitespace-nowrap shrink-0"
          >
            <span>View all FAQs</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        <div className="divide-y divide-slate-200 border border-slate-200 rounded-2xl bg-white overflow-hidden">
          {HOME_FAQS.map((faq) => (
            <details key={faq.question} className="group">
              <summary className="flex items-center justify-between gap-4 px-5 sm:px-6 py-4 min-h-[44px] cursor-pointer list-none text-left font-semibold text-sm sm:text-base text-slate-900 hover:bg-slate-50 transition-colors">
                <span>{faq.question}</span>
                <ChevronDown
                  className="w-4 h-4 text-slate-500 shrink-0 transition-transform group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <div className="px-5 sm:px-6 pb-5 pt-1 text-sm sm:text-base text-slate-600 leading-relaxed">
                {faq.answer}
              </div>
            </details>
          ))}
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
