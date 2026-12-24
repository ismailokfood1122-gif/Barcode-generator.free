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
          Practical guides for creating reliable QR codes, troubleshooting scans, preparing print artwork, and deploying this website online.
        </p>
      </header>

      <section className="space-y-4 text-slate-700 leading-relaxed">
        <h2 className="text-xl font-bold text-slate-900">01. Creating your first QR code</h2>
        <ol className="list-decimal pl-5 space-y-2.5 text-sm sm:text-base">
          <li>Open the <a href="/" onClick={(e) => { e.preventDefault(); onNavigate('/'); }} className="text-blue-700 underline underline-offset-2">QR Code Generator</a> and choose a content type tab (Website URL, Text, Phone, Email, Wi-Fi, WhatsApp, Contact Card, or Google Maps).</li>
          <li>Fill in the required fields. The preview on the right updates instantly as you type and validates formatting errors.</li>
          <li>Optionally adjust the foreground color, background color, border margin, export size, and center logo.</li>
          <li>Verify there is no low-contrast warning, then download as <strong>PNG</strong>, <strong>JPG</strong>, or <strong>SVG</strong>.</li>
        </ol>
      </section>

      <section className="border-t border-slate-200 pt-8 space-y-4 text-slate-700 leading-relaxed">
        <h2 className="text-xl font-bold text-slate-900">02. Troubleshooting unscannable QR codes</h2>
        <div className="space-y-4 text-sm sm:text-base">
          <div>
            <h3 className="font-semibold text-slate-900">Low contrast or inverted colors</h3>
            <p className="mt-1 text-slate-600">
              Ensure the QR squares are significantly darker than the background. Avoid light yellow, cyan, or pastel foregrounds on white paper.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-slate-900">Logo covers too much of the pattern</h3>
            <p className="mt-1 text-slate-600">
              Keep the logo slider around 18%–22%. Simple square icons with solid shapes scan more reliably than wide banners or thin text logos.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-slate-900">Wi-Fi QR code fails to connect</h3>
            <p className="mt-1 text-slate-600">
              Confirm the network name (SSID) matches capitalization exactly, double-check the password, and select WPA / WPA2 / WPA3 for most modern routers.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-slate-900">Camera scanner won&apos;t open</h3>
            <p className="mt-1 text-slate-600">
              Camera APIs require HTTPS and explicit browser permission. If your browser blocks camera access or you are on a desktop without a webcam, switch to the <strong>Upload Image</strong> tab inside the scanner.
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200 pt-8 space-y-4 text-slate-700 leading-relaxed">
        <h2 className="text-xl font-bold text-slate-900">03. Pre-print checklist</h2>
        <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
          <li>Download <strong>SVG</strong> for printed signs, packaging, flyers, or business cards.</li>
          <li>Print one sample copy at actual size on your intended paper stock.</li>
          <li>Check for glossy lamination glare under bright indoor or outdoor lighting.</li>
          <li>Scan the printed sample using at least two phones (iOS and Android) from the expected standing distance.</li>
          <li>Confirm the destination URL loads cleanly on mobile screens and uses HTTPS.</li>
        </ul>
      </section>

      <section className="border-t border-slate-200 pt-8 space-y-4 text-slate-700 leading-relaxed">
        <h2 className="text-xl font-bold text-slate-900">04. Free online hosting &amp; custom domain guide</h2>
        <p className="text-sm sm:text-base text-slate-600">
          Site owners can deploy QR Smart Hub online using free tiers on modern web hosts:
        </p>
        <ol className="list-decimal pl-5 space-y-2.5 text-sm sm:text-base">
          <li>
            <strong>Push your code to GitHub:</strong> Save the project files in a private or public GitHub repository.
          </li>
          <li>
            <strong>Choose a free host:</strong>
            <ul className="list-disc pl-5 mt-1.5 space-y-1 text-slate-600">
              <li><strong>Render or Railway (recommended for contact form API):</strong> Runs <code className="font-mono text-xs bg-slate-100 px-1 py-0.5 rounded">npm run build</code> and <code className="font-mono text-xs bg-slate-100 px-1 py-0.5 rounded">npm start</code> so the Express contact API and dynamic SEO tags work out of the box.</li>
              <li><strong>Cloudflare Pages, Netlify, or Vercel (fast static hosting):</strong> Build command <code className="font-mono text-xs bg-slate-100 px-1 py-0.5 rounded">npm run build</code>, output directory <code className="font-mono text-xs bg-slate-100 px-1 py-0.5 rounded">dist</code>. All QR generation and scanning works 100% client-side.</li>
            </ul>
          </li>
          <li>
            <strong>Connect a custom domain:</strong> In your host&apos;s Domain settings, add your domain name (for example <code className="font-mono text-xs bg-slate-100 px-1 py-0.5 rounded">example.com</code>) and add the provided A/CNAME DNS records at your registrar. Free HTTPS SSL certificates issue automatically.
          </li>
          <li>
            <strong>Update SEO &amp; verification files:</strong> Replace <code className="font-mono text-xs bg-slate-100 px-1 py-0.5 rounded">your-domain.example</code> in <code className="font-mono text-xs bg-slate-100 px-1 py-0.5 rounded">public/sitemap.xml</code> and <code className="font-mono text-xs bg-slate-100 px-1 py-0.5 rounded">public/robots.txt</code> (or set <code className="font-mono text-xs bg-slate-100 px-1 py-0.5 rounded">APP_URL</code>), configure <code className="font-mono text-xs bg-slate-100 px-1 py-0.5 rounded">GOOGLE_SITE_VERIFICATION</code> for Search Console, and update <code className="font-mono text-xs bg-slate-100 px-1 py-0.5 rounded">public/ads.txt</code> only after receiving approval from Google AdSense.
          </li>
        </ol>
      </section>

      <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <p className="text-sm text-slate-700">Still stuck or found an issue? Reach out through our Contact page.</p>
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
