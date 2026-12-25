interface HelpPageProps {
  onNavigate: (path: string) => void;
}

export function HelpPage({ onNavigate }: HelpPageProps) {
  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-12">
      <header className="space-y-3">
        <h1 className="text-[clamp(2rem,3.6vw,2.75rem)] font-bold tracking-tight text-slate-900 leading-[1.15]">
          Help &amp; Support
        </h1>
        <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
          Practical troubleshooting steps, file format advice, and pre-print checklists for getting reliable scans from every QR code you create or read.
        </p>
      </header>

      <section className="space-y-4 text-slate-700 leading-relaxed">
        <h2 className="text-xl font-bold text-slate-900">01. Quick start: creating a QR code</h2>
        <ol className="list-decimal pl-5 space-y-2.5 text-sm sm:text-base">
          <li>
            Open the{' '}
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="text-blue-700 underline underline-offset-2"
            >
              QR Code Generator
            </a>{' '}
            and pick a content tab (Website URL, Text, Phone, Email, Wi-Fi, WhatsApp, Contact Card, or Google Maps).
          </li>
          <li>Enter your details. The preview updates immediately and warns you about invalid links or missing required fields.</li>
          <li>Optionally adjust colors, export size, border margin, error correction level, or upload a center logo image.</li>
          <li>Confirm there is no low-contrast warning, then download as <strong>PNG</strong>, <strong>JPG</strong>, or <strong>SVG</strong>.</li>
        </ol>
      </section>

      <section className="border-t border-slate-200 pt-8 space-y-4 text-slate-700 leading-relaxed">
        <h2 className="text-xl font-bold text-slate-900">02. Troubleshooting common scan issues</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm sm:text-base">
          <div className="space-y-1.5">
            <h3 className="font-semibold text-slate-900">Low contrast or inverted colors</h3>
            <p className="text-slate-600">
              Keep QR squares significantly darker than the background. Avoid yellow, cyan, or pastel foregrounds on white paper, and avoid white-on-black codes for older Android scanners.
            </p>
          </div>
          <div className="space-y-1.5">
            <h3 className="font-semibold text-slate-900">Logo covers too much of the grid</h3>
            <p className="text-slate-600">
              Keep the logo slider between 16% and 24%. Simple square icons with solid shapes scan much faster than wide horizontal wordmarks.
            </p>
          </div>
          <div className="space-y-1.5">
            <h3 className="font-semibold text-slate-900">Wi-Fi QR code fails to join</h3>
            <p className="text-slate-600">
              Check exact capitalization and spaces in the network name (SSID), verify the password, and select WPA / WPA2 / WPA3 for most modern routers.
            </p>
          </div>
          <div className="space-y-1.5">
            <h3 className="font-semibold text-slate-900">Camera scanner does not open</h3>
            <p className="text-slate-600">
              Camera access requires HTTPS and explicit browser permission. If your device has no webcam or blocks camera access, switch to the <strong>Upload Image</strong> tab inside the scanner.
            </p>
          </div>
          <div className="space-y-1.5">
            <h3 className="font-semibold text-slate-900">Blurry image after resizing</h3>
            <p className="text-slate-600">
              Never stretch a 256 px PNG onto a poster. Re-export the code as <strong>SVG</strong> for infinite sharp scaling or choose <strong>2048 px PNG</strong> for large print layouts.
            </p>
          </div>
          <div className="space-y-1.5">
            <h3 className="font-semibold text-slate-900">WhatsApp link shows an error</h3>
            <p className="text-slate-600">
              Include your full country code using digits only (for example <code className="font-mono text-xs bg-slate-100 px-1 py-0.5 rounded">15551234567</code>), with no spaces, brackets, or plus symbols.
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200 pt-8 space-y-4 text-slate-700 leading-relaxed">
        <h2 className="text-xl font-bold text-slate-900">03. Choosing the right export format</h2>
        <div className="overflow-x-auto border border-slate-200 rounded-xl">
          <table className="w-full text-left border-collapse text-sm">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="py-3 px-4 font-semibold text-slate-900">Format</th>
                <th className="py-3 px-4 font-semibold text-slate-900">Type</th>
                <th className="py-3 px-4 font-semibold text-slate-900">Recommended use</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              <tr>
                <td className="py-3 px-4 font-medium text-slate-900">PNG</td>
                <td className="py-3 px-4 text-slate-600">Lossless raster</td>
                <td className="py-3 px-4 text-slate-700">Websites, slide decks, emails, PDF documents, and social graphics.</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium text-slate-900">JPG</td>
                <td className="py-3 px-4 text-slate-600">Compressed raster</td>
                <td className="py-3 px-4 text-slate-700">Legacy upload forms or editors that specifically require JPEG files.</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium text-slate-900">SVG</td>
                <td className="py-3 px-4 text-slate-600">Scalable vector</td>
                <td className="py-3 px-4 text-slate-700">Commercial printing, banners, menus, packaging, stickers, and design tools.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="border-t border-slate-200 pt-8 space-y-4 text-slate-700 leading-relaxed">
        <h2 className="text-xl font-bold text-slate-900">04. Pre-print verification checklist</h2>
        <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
          <li>Download <strong>SVG</strong> for signs, packaging, flyers, or business cards.</li>
          <li>Print one sample copy at actual final size on the exact paper or sticker stock you plan to use.</li>
          <li>Inspect for glare or reflection from glossy lamination under real lighting conditions.</li>
          <li>Test the printed sample with at least two phones (iOS and Android) from the intended reading distance.</li>
          <li>Verify the destination URL uses HTTPS and opens quickly on a mobile connection.</li>
        </ul>
      </section>

      <section className="border-t border-slate-200 pt-8 space-y-3 text-sm sm:text-base text-slate-700 leading-relaxed">
        <h2 className="text-xl font-bold text-slate-900">05. Learn more</h2>
        <p>
          Looking for deeper tutorials on static vs. dynamic QR codes, error correction recovery math, or step-by-step business card and restaurant setups? Visit our{' '}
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
          or browse the{' '}
          <a
            href="/faq"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/faq');
            }}
            className="text-blue-700 underline underline-offset-2"
          >
            FAQ page
          </a>
          .
        </p>
      </section>

      <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <p className="text-sm text-slate-700">Still stuck or noticed a bug? Reach out through our Contact page.</p>
        <a
          href="/contact"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/contact');
          }}
          className="px-4 py-2.5 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap shrink-0 text-center"
        >
          Contact Support
        </a>
      </div>
    </article>
  );
}
