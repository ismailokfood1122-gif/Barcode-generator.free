import { ArrowRight } from 'lucide-react';
import { AdSlot } from '../components/AdSlot';
import type { CookieConsentValue } from '../components/Layout';
import { GUIDE_ARTICLES } from '../data/guides';

interface GuidesPageProps {
  onNavigate: (path: string) => void;
  cookieConsent: CookieConsentValue;
}

const STATIC_VS_DYNAMIC_ROWS = [
  {
    feature: 'Where data is stored',
    staticVal: 'Directly inside the QR grid pattern',
    dynamicVal: 'On a third-party redirect server',
  },
  {
    feature: 'Expiration',
    staticVal: 'Never expires as long as the destination exists',
    dynamicVal: 'Stops working if the provider plan ends',
  },
  {
    feature: 'Edit destination after printing',
    staticVal: 'No (generate and reprint a new code)',
    dynamicVal: 'Yes (redirect target can be swapped online)',
  },
  {
    feature: 'Scan analytics',
    staticVal: 'None built into the QR itself',
    dynamicVal: 'Counts scans through the intermediary server',
  },
  {
    feature: 'Account or recurring fee',
    staticVal: 'Not required',
    dynamicVal: 'Usually requires an account or subscription',
  },
  {
    feature: 'Privacy & independence',
    staticVal: 'Direct connection to your link or local data',
    dynamicVal: 'Third party sees visitor requests first',
  },
];

const ERROR_CORRECTION_ROWS = [
  {
    level: 'L (Low)',
    recovery: '~7%',
    bestFor: 'Clean digital screens, large billboards, long URLs or text',
    logoAdvice: 'Avoid center logos',
  },
  {
    level: 'M (Medium)',
    recovery: '~15%',
    bestFor: 'Standard flyers, brochures, documents, and web embeds',
    logoAdvice: 'Keep logos very small or omit',
  },
  {
    level: 'Q (Quartile)',
    recovery: '~25%',
    bestFor: 'Product packaging, outdoor labels, glossy menus',
    logoAdvice: 'Suitable for compact icons',
  },
  {
    level: 'H (High)',
    recovery: '~30%',
    bestFor: 'Branded QR codes with center logos, harsh environments',
    logoAdvice: 'Recommended (auto-enabled with logos)',
  },
];

const TUTORIAL_LINKS = [
  { id: 'static-vs-dynamic', title: 'Static vs. Dynamic QR Codes' },
  { id: 'print-production', title: 'Print-Ready Design & Resolution' },
  { id: 'use-cases', title: 'Step-by-Step Use-Case Tutorials' },
  { id: 'error-correction', title: 'Error Correction & Data Capacity' },
  { id: 'safe-scanning', title: 'Public QR Safety & Scam Prevention' },
];

export function GuidesPage({ onNavigate, cookieConsent }: GuidesPageProps) {
  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-14">
      <header className="space-y-4">
        <h1 className="text-[clamp(2rem,3.6vw,2.75rem)] font-bold tracking-tight text-slate-900 leading-[1.15]">
          QR Code Guides &amp; Tutorials
        </h1>
        <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
          Practical, technical guides to help you choose the right QR format, prepare crisp artwork for commercial printing, configure Wi-Fi and vCard codes accurately, and scan unfamiliar codes safely.
        </p>

        {/* Jump Navigation */}
        <nav aria-label="Guide Sections" className="pt-2 flex flex-wrap gap-x-5 gap-y-2 text-sm">
          {TUTORIAL_LINKS.map((item, index) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="text-blue-700 hover:text-blue-900 underline underline-offset-4 decoration-blue-200 hover:decoration-blue-700 transition-colors"
            >
              {index + 1}. {item.title}
            </a>
          ))}
        </nav>
      </header>

      <section aria-label="All QR code guide articles" className="space-y-5">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">
          All guide articles
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {GUIDE_ARTICLES.map((guide) => (
            <a
              key={guide.slug}
              href={`/guides/${guide.slug}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(`/guides/${guide.slug}`);
              }}
              className="group bg-white border border-slate-200 hover:border-blue-400 rounded-xl p-5 transition-colors"
            >
              <h3 className="text-base font-semibold text-slate-900 group-hover:text-blue-700">
                {guide.h1}
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                {guide.summary}
              </p>
              <p className="mt-3 text-xs text-slate-500">
                By QR Smart Hub Team · December 28, 2026
              </p>
            </a>
          ))}
        </div>
      </section>

      {/* Guide 1: Static vs Dynamic */}
      <section id="static-vs-dynamic" className="space-y-5 scroll-mt-24">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">
          1. Static vs. dynamic QR codes: which one should you use?
        </h2>
        <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
          Understanding the difference between static and dynamic QR codes prevents broken links months after you print menus, flyers, or packaging. Every code generated by QR Smart Hub is a <strong>static QR code</strong>, meaning the complete payload—whether a website address, phone number, email draft, Wi-Fi password, or vCard—is written straight into the square matrix.
        </p>
        <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
          Dynamic QR codes encode a short intermediary link controlled by a SaaS provider. That lets you swap destinations later and count clicks, but it also introduces a permanent dependency: if the provider shuts down, limits free scans, or expires your trial, every printed sticker stops working immediately.
        </p>

        <div className="overflow-x-auto border border-slate-200 rounded-xl">
          <table className="w-full text-left border-collapse text-sm">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="py-3 px-4 font-semibold text-slate-900">Comparison factor</th>
                <th className="py-3 px-4 font-semibold text-slate-900">Static QR code</th>
                <th className="py-3 px-4 font-semibold text-slate-900">Dynamic QR code</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              {STATIC_VS_DYNAMIC_ROWS.map((row) => (
                <tr key={row.feature}>
                  <td className="py-3 px-4 font-medium text-slate-900">{row.feature}</td>
                  <td className="py-3 px-4 text-slate-700">{row.staticVal}</td>
                  <td className="py-3 px-4 text-slate-600">{row.dynamicVal}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
          <strong>Practical tip:</strong> If you want updatable behavior <em>without</em> paying for a third-party QR shortener, encode a permanent URL on your own domain (for example, <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">https://yourdomain.com/menu</code>) as a static QR code. Whenever your menu PDF or promotional page changes, simply update the content at that same URL on your website.
        </p>
      </section>

      <AdSlot cookieConsent={cookieConsent} label="Advertisement" />

      {/* Guide 2: Print Production */}
      <section id="print-production" className="border-t border-slate-200 pt-10 space-y-5 scroll-mt-24">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">
          2. How to create print-ready QR codes that scan on the first try
        </h2>
        <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
          A QR code that scans instantaneously on a laptop screen can still fail on paper if its ink contrast, border margin, or physical size is wrong. Follow these five checks before sending artwork to a print shop.
        </p>

        <div className="space-y-5 text-sm sm:text-base text-slate-700 leading-relaxed">
          <div>
            <h3 className="font-semibold text-slate-900">Choose vector SVG for any physical print</h3>
            <p className="mt-1">
              Raster images like JPG or small PNG files blur when enlarged, softening the sharp corners camera sensors look for. Download <strong>SVG</strong> for business cards, flyers, table tents, stickers, and banners so printing presses render mathematically crisp edges at any dimension. If your layout software requires a raster image, choose a <strong>1024 px or 2048 px PNG</strong> at 300 DPI.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-slate-900">Follow the 10:1 scanning distance ratio</h3>
            <p className="mt-1">
              Divide the maximum expected scanning distance by ten to get your minimum QR code width. A poster scanned from 1 meter (100 cm) away should display a code at least 10 cm (4 inches) wide. Never shrink complex vCard or long URL codes below 2 cm (0.8 inches), because high-density grids pack too many tiny squares into a small print area.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-slate-900">Maintain dark-on-light contrast and avoid glossy glare</h3>
            <p className="mt-1">
              Stick to dark modules (black, charcoal, deep navy, or royal blue) on pure white or very pale matte backgrounds. Avoid metallic foils, translucent window decals with busy backgrounds, and heavy glossy lamination right over overhead ceiling lights. If you print on curved bottles or cans, keep the code narrow enough that the outer corner squares remain visible in a single flat camera shot.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-slate-900">Protect the quiet zone margin</h3>
            <p className="mt-1">
              Every QR specification requires an empty light border around all four sides of the pattern, called the <strong>quiet zone</strong>. Never crop this border or place decorative frames touching the corner finder squares. A border margin of 2 to 4 modules in the generator provides a clean buffer that works reliably across iOS and Android cameras.
            </p>
          </div>
        </div>
      </section>

      {/* Guide 3: Use-Case Tutorials */}
      <section id="use-cases" className="border-t border-slate-200 pt-10 space-y-6 scroll-mt-24">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">
          3. Step-by-step tutorials for common real-world scenarios
        </h2>

        <div className="space-y-6">
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-2.5">
            <h3 className="text-lg font-semibold text-slate-900">
              Tutorial A: Share guest Wi-Fi without reading passwords aloud
            </h3>
            <ol className="list-decimal pl-5 space-y-1.5 text-sm text-slate-700 leading-relaxed">
              <li>Select the <strong>Wi-Fi</strong> tab in the QR Code Generator.</li>
              <li>Enter your exact network name (SSID). Capitalization and spaces must match your router settings precisely.</li>
              <li>Choose <strong>WPA / WPA2 / WPA3</strong> (standard for modern routers), enter your guest password, and check &ldquo;hidden network&rdquo; only if your router hides its SSID broadcast.</li>
              <li>Download as PNG or SVG and place a printed card near your reception desk or guest room. Security tip: always share a dedicated <em>guest</em> Wi-Fi network rather than your primary private network.</li>
            </ol>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-2.5">
            <h3 className="text-lg font-semibold text-slate-900">
              Tutorial B: Create a digital business card (vCard 3.0)
            </h3>
            <ol className="list-decimal pl-5 space-y-1.5 text-sm text-slate-700 leading-relaxed">
              <li>Choose the <strong>Contact Card</strong> tab and fill in only the essential fields (Name, Company, Phone, Email, Website). Fewer characters produce a simpler, faster-scanning matrix.</li>
              <li>Add your phone number in full international format (for example <code className="font-mono text-xs bg-white px-1 py-0.5 border border-slate-200 rounded">+1 555 019 2834</code>) so contacts work regardless of where someone scans your card.</li>
              <li>Export as <strong>SVG</strong> for your print designer and test on both iPhone Camera and Android Lens to confirm the &ldquo;Add to Contacts&rdquo; prompt populates each field cleanly.</li>
            </ol>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-2.5">
            <h3 className="text-lg font-semibold text-slate-900">
              Tutorial C: Set up direct WhatsApp customer support links
            </h3>
            <ol className="list-decimal pl-5 space-y-1.5 text-sm text-slate-700 leading-relaxed">
              <li>Select the <strong>WhatsApp</strong> tab and enter your business number with country code using digits only (no <code className="font-mono text-xs bg-white px-1 py-0.5 border border-slate-200 rounded">+</code>, spaces, or dashes).</li>
              <li>Add a short optional pre-filled message such as &ldquo;Hello, I have a question about an order.&rdquo;</li>
              <li>Place the printed code on receipts, packaging inserts, or storefront signs with a clear call to action explaining what scanning opens.</li>
            </ol>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-2.5">
            <h3 className="text-lg font-semibold text-slate-900">
              Tutorial D: Help visitors navigate to an event or storefront
            </h3>
            <ol className="list-decimal pl-5 space-y-1.5 text-sm text-slate-700 leading-relaxed">
              <li>Open the <strong>Google Maps</strong> tab and choose <strong>Place / Address</strong> for named buildings, or <strong>Coordinates</strong> for outdoor trailheads, festival gates, and parking lots without a street address.</li>
              <li>Scan the generated preview with your phone to verify the pin drops at the correct entrance before printing invitations or event badges.</li>
            </ol>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-2.5">
            <h3 className="text-lg font-semibold text-slate-900">
              Tutorial E: Keep restaurant menus and flyers easy to read
            </h3>
            <ol className="list-decimal pl-5 space-y-1.5 text-sm text-slate-700 leading-relaxed">
              <li>Always link to a mobile-friendly web page (HTTPS) rather than an oversized desktop PDF that forces pinching and zooming.</li>
              <li>Print a short plain-text fallback URL underneath the QR code so guests with older cameras or low battery can still visit the page manually.</li>
              <li>Check that your dining room lighting does not cast harsh reflections off laminated table tents.</li>
            </ol>
          </div>
        </div>
      </section>

      {/* Guide 4: Error Correction & Capacity */}
      <section id="error-correction" className="border-t border-slate-200 pt-10 space-y-5 scroll-mt-24">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">
          4. Error correction levels and data capacity explained
        </h2>
        <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
          Under the ISO/IEC 18004 standard, QR codes rely on <strong>Reed–Solomon error correction</strong>. Mathematical backup blocks are stored directly alongside your data modules so damaged, creased, smudged, or partially covered symbols still decode accurately. Higher error correction increases reliability but also adds more squares to the grid.
        </p>

        <div className="overflow-x-auto border border-slate-200 rounded-xl">
          <table className="w-full text-left border-collapse text-sm">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="py-3 px-4 font-semibold text-slate-900">Level</th>
                <th className="py-3 px-4 font-semibold text-slate-900">Max damage recovery</th>
                <th className="py-3 px-4 font-semibold text-slate-900">Best use case</th>
                <th className="py-3 px-4 font-semibold text-slate-900">Center logo guidance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              {ERROR_CORRECTION_ROWS.map((row) => (
                <tr key={row.level}>
                  <td className="py-3 px-4 font-medium text-slate-900">{row.level}</td>
                  <td className="py-3 px-4 text-slate-700 tabular-nums">{row.recovery}</td>
                  <td className="py-3 px-4 text-slate-700">{row.bestFor}</td>
                  <td className="py-3 px-4 text-slate-600">{row.logoAdvice}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
          <strong>Why shorter data scans faster:</strong> As you add characters to a QR code, the version number increases—expanding the grid from 21×21 modules (Version 1) up to 177×177 modules (Version 40). For example, a crisp 25-character HTTPS URL creates a sparse, bold pattern that unlocks instantly even in low light, whereas a 500-character paragraph produces a dense grid that demands a larger print size and steady hand.
        </p>
      </section>

      {/* Guide 5: Safe Scanning */}
      <section id="safe-scanning" className="border-t border-slate-200 pt-10 space-y-5 scroll-mt-24">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">
          5. Staying safe when scanning QR codes in public
        </h2>
        <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
          Because humans cannot read a QR code pattern by eye, malicious actors sometimes place fake stickers over legitimate signs on parking meters, transit kiosks, or café tables—a technique often called <em>quishing</em> (QR phishing). Protecting yourself takes just a few seconds:
        </p>
        <ul className="list-disc pl-5 space-y-2.5 text-sm sm:text-base text-slate-700 leading-relaxed">
          <li>
            <strong>Inspect the full domain before opening:</strong> Always check the exact URL preview shown by your camera or the <a href="/scanner" onClick={(e) => { e.preventDefault(); onNavigate('/scanner'); }} className="text-blue-700 underline underline-offset-2">QR Smart Hub Scanner</a>. Look closely for lookalike spellings (such as swapped letters or unexpected subdomains).
          </li>
          <li>
            <strong>Watch for pasted stickers:</strong> If a QR label looks peeled, bumped, or stuck awkwardly over an existing printed poster, verify it with staff or navigate to the official website manually instead of scanning.
          </li>
          <li>
            <strong>Never enter passwords immediately after scanning:</strong> Legitimate businesses rarely ask you to sign in to banking, email, or payment portals directly from an unsolicited street flyer or postcard QR code.
          </li>
          <li>
            <strong>Use safer scanner defaults:</strong> QR Smart Hub blocks unsafe link schemes (such as <code className="font-mono text-xs bg-slate-100 px-1 py-0.5 rounded">javascript:</code> or <code className="font-mono text-xs bg-slate-100 px-1 py-0.5 rounded">data:</code>) and only enables clickable links for standard <code className="font-mono text-xs bg-slate-100 px-1 py-0.5 rounded">https:</code>, <code className="font-mono text-xs bg-slate-100 px-1 py-0.5 rounded">http:</code>, <code className="font-mono text-xs bg-slate-100 px-1 py-0.5 rounded">mailto:</code>, and <code className="font-mono text-xs bg-slate-100 px-1 py-0.5 rounded">tel:</code> addresses.
          </li>
        </ul>
      </section>

      <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">Ready to build or verify a QR code?</h2>
          <p className="text-sm text-slate-600 mt-1">
            Generate crisp static QR codes locally in your browser or test any saved image with our scanner.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 shrink-0">
          <a
            href="/scanner"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/scanner');
            }}
            className="px-4 py-2.5 text-sm font-medium text-slate-800 bg-white border border-slate-300 hover:border-blue-600 hover:text-blue-700 rounded-lg transition-colors whitespace-nowrap"
          >
            Open Scanner
          </a>
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap"
          >
            <span>Create QR Code</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}
