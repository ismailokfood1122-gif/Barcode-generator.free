import { QrScanner } from '../components/QrScanner';
import { AdSlot } from '../components/AdSlot';
import type { CookieConsentValue } from '../components/Layout';

interface ScannerPageProps {
  onNavigate: (path: string) => void;
  cookieConsent: CookieConsentValue;
}

const SCANNER_FAQ = [
  {
    question: 'Can I scan a QR code from a photo or screenshot?',
    answer:
      'Yes. Switch to the Upload Image tab, then drag and drop the image or select it from your device. PNG, JPG, WebP, and GIF images up to 15 MB are supported, and decoding happens locally in your browser.',
  },
  {
    question: 'Does this scanner upload my camera feed or images to a server?',
    answer:
      'No. Camera frames and uploaded images are decoded on your device using JavaScript. Nothing is recorded, uploaded, or stored by QR Smart Hub.',
  },
  {
    question: 'Why does the scanner ask for camera permission?',
    answer:
      'Browsers require your explicit permission before any website can use the camera. Permission is requested only when you press Allow Camera & Scan, the feed stops after a code is detected or when you press Stop Camera, and you can revoke access anytime in your browser settings.',
  },
  {
    question: 'What should I check before opening a scanned link?',
    answer:
      'Read the full domain in the result panel and compare it with the brand or organization you expected. Watch for lookalike spellings, extra subdomains, and URL shorteners on public stickers or flyers. The scanner blocks dangerous schemes such as javascript: and data: from becoming clickable links.',
  },
  {
    question: 'Why will my QR code not scan?',
    answer:
      'The most common causes are blur, glare, low contrast between the code and its background, a cropped quiet-zone border, or holding the camera too close to focus. Crop screenshots closer with a small white border left around the code, improve the lighting, and try again.',
  },
  {
    question: 'Can I scan Wi-Fi, contact, or WhatsApp QR codes?',
    answer:
      'Yes. The scanner decodes the underlying text for Wi-Fi credentials, vCard contacts, phone numbers, email addresses, WhatsApp links, map links, and plain text, and shows you the result so you can copy it or act on it.',
  },
];

export function ScannerPage({ onNavigate, cookieConsent }: ScannerPageProps) {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: SCANNER_FAQ.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };

  const go = (path: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <header className="max-w-3xl">
        <h1 className="text-[clamp(2rem,3.6vw,2.75rem)] font-bold tracking-tight text-slate-900 leading-[1.15]">
          QR Code Scanner
        </h1>
        <p className="mt-3 text-base sm:text-lg text-slate-600 leading-relaxed">
          Scan QR codes directly in your browser using your phone or laptop
          camera, or upload an image file or screenshot. All decoding happens
          locally on your device—no images or video frames are sent to a
          server.
        </p>
      </header>

      <QrScanner />

      {/* Separated Ad Placement */}
      <AdSlot cookieConsent={cookieConsent} label="Advertisement" />

      <section className="max-w-3xl space-y-4">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">
          How to scan a QR code with your camera
        </h2>
        <ol className="list-decimal pl-5 space-y-2 text-slate-700 leading-relaxed">
          <li>
            Keep the <strong>Use Camera</strong> tab selected and press{' '}
            <strong>Allow Camera &amp; Scan</strong>. Your browser will ask
            for permission first—nothing is captured before you agree.
          </li>
          <li>
            Point the camera steadily at the QR code so the whole symbol,
            including its white border, fits inside the frame. Good light and
            a flat angle decode fastest.
          </li>
          <li>
            Hold still for a moment. The scanner reads the code automatically
            and stops the camera as soon as it succeeds.
          </li>
          <li>
            Read the decoded result before acting on it. Use{' '}
            <strong>Switch Camera</strong> if your device has front and rear
            cameras, or <strong>Stop Camera</strong> to end the session at
            any time.
          </li>
        </ol>
        <p className="text-slate-700 leading-relaxed">
          If the permission prompt was blocked earlier, open your browser’s
          site settings for this page, allow camera access, and reload. On
          laptops without a camera, the upload option below works just as
          well.
        </p>
      </section>

      <section className="max-w-3xl space-y-4">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">
          How to scan a QR code from an image or screenshot
        </h2>
        <p className="text-slate-700 leading-relaxed">
          Switch to the <strong>Upload Image</strong> tab and drag a photo,
          screenshot, or downloaded QR image into the drop zone, or select
          the file from your device. PNG, JPG, WebP, and GIF images up to
          15 MB are supported. This is the easiest way to check a QR code
          someone sent you in a chat, a code saved in your photo library, or
          the final artwork file before you send a design to print.
        </p>
        <p className="text-slate-700 leading-relaxed">
          For the most reliable result, crop the image so the QR code fills
          most of the frame while keeping a small white border around it.
          Avoid heavy filters, extreme angles, and screenshots taken at very
          low resolution, because the scanner needs each black and white
          square to stay distinct.
        </p>
      </section>

      <section className="max-w-3xl space-y-4">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">
          What to check after scanning
        </h2>
        <p className="text-slate-700 leading-relaxed">
          A QR code hides its destination until it is decoded, so treat the
          result panel as your safety check. Read the full domain before
          opening any link, especially on public flyers, parking meters, and
          restaurant tables where a sticker could have been placed over the
          original code. Lookalike spellings, unexpected subdomains, and
          shortened URLs deserve extra caution.
        </p>
        <p className="text-slate-700 leading-relaxed">
          The scanner shows the decoded content as text first and blocks
          dangerous link schemes such as <code>javascript:</code> and{' '}
          <code>data:</code> from becoming clickable. For Wi-Fi, contact,
          phone, email, WhatsApp, and map codes, confirm the network name,
          person, or number matches what you expected before joining, saving,
          or calling.
        </p>
      </section>

      <section className="max-w-3xl space-y-4">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">
          Why a QR code will not scan
        </h2>
        <ul className="list-disc pl-5 space-y-2 text-slate-700 leading-relaxed">
          <li>
            <strong>Blur or glare:</strong> glossy lamination, reflections,
            and shaky photos merge neighboring squares. Change the angle or
            lighting and hold the camera steady.
          </li>
          <li>
            <strong>Low contrast:</strong> pale colors on a light background
            are hard for cameras to separate. Dark codes on white scan best.
          </li>
          <li>
            <strong>Cropped border:</strong> scanners need the empty quiet
            zone around the symbol to find its edges. Do not crop it away.
          </li>
          <li>
            <strong>Too small or too dense:</strong> long URLs and large
            vCards create dense grids. Move closer, use a larger print, or
            shorten the encoded content.
          </li>
          <li>
            <strong>Damage or a big logo:</strong> scratches and oversized
            center logos cover data. Error correction can recover some
            damage, but not unlimited amounts.
          </li>
        </ul>
        <p className="text-slate-700 leading-relaxed">
          Still stuck? Our{' '}
          <a
            href="/help"
            onClick={go('/help')}
            className="text-blue-700 underline underline-offset-2"
          >
            Help &amp; Support guide
          </a>{' '}
          walks through camera permissions and print checks step by step.
        </p>
      </section>

      <section className="max-w-3xl space-y-4">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">
          Your privacy when scanning
        </h2>
        <p className="text-slate-700 leading-relaxed">
          Decoding runs entirely in your browser. Camera frames are processed
          in memory to find the code and are never recorded or uploaded, and
          uploaded images stay on your device. Camera access begins only
          after you press the allow button, stops when a code is found or
          when you stop it, and can be revoked anytime in browser settings.
          Full details are in our{' '}
          <a
            href="/privacy-policy"
            onClick={go('/privacy-policy')}
            className="text-blue-700 underline underline-offset-2"
          >
            Privacy Policy
          </a>
          .
        </p>
      </section>

      <section className="max-w-3xl space-y-5">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">
          QR scanner frequently asked questions
        </h2>
        <div className="space-y-5">
          {SCANNER_FAQ.map((item) => (
            <div key={item.question} className="space-y-1.5">
              <h3 className="text-base font-semibold text-slate-900">
                {item.question}
              </h3>
              <p className="text-slate-700 leading-relaxed">{item.answer}</p>
            </div>
          ))}
        </div>
        <p className="text-slate-700 leading-relaxed">
          More answers about generating, printing, and customizing codes are
          on our{' '}
          <a
            href="/faq"
            onClick={go('/faq')}
            className="text-blue-700 underline underline-offset-2"
          >
            FAQ page
          </a>
          .
        </p>
      </section>

      <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">
            Want to create your own QR code?
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Generate codes for websites, Wi-Fi, contacts, email, phone
            numbers, WhatsApp, and maps.
          </p>
        </div>
        <a
          href="/"
          onClick={go('/')}
          className="px-4 py-2.5 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap shrink-0 text-center"
        >
          Go to Generator
        </a>
      </div>
    </div>
  );
}
