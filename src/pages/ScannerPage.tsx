import { QrScanner } from '../components/QrScanner';
import { AdSlot } from '../components/AdSlot';
import type { CookieConsentValue } from '../components/Layout';

interface ScannerPageProps {
  onNavigate: (path: string) => void;
  cookieConsent: CookieConsentValue;
}

export function ScannerPage({ onNavigate, cookieConsent }: ScannerPageProps) {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-12">
      <header className="max-w-3xl">
        <h1 className="text-[clamp(2rem,3.6vw,2.75rem)] font-bold tracking-tight text-slate-900 leading-[1.15]">
          QR Code Scanner
        </h1>
        <p className="mt-3 text-base sm:text-lg text-slate-600 leading-relaxed">
          Scan QR codes directly in your browser using your phone or laptop camera, or upload an image file or screenshot. All decoding happens locally on your device—no images or video frames are sent to a server.
        </p>
      </header>

      <QrScanner />

      {/* Separated Ad Placement */}
      <AdSlot cookieConsent={cookieConsent} label="Advertisement" />

      {/* Educational guidance on safe scanning */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-4">
        <div className="border-t border-slate-200 pt-5 space-y-2">
          <h2 className="text-lg font-semibold text-slate-900">
            01. Check links before opening
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            QR codes hide their destination address until decoded. Always read the full domain shown in the result panel before visiting an external website, especially on public flyers or stickers.
          </p>
        </div>

        <div className="border-t border-slate-200 pt-5 space-y-2">
          <h2 className="text-lg font-semibold text-slate-900">
            02. Camera permission stays in your control
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Your browser prompts before sharing the camera, and the feed stops immediately after a code is detected or when you press Stop Camera. You can revoke permission anytime in browser settings.
          </p>
        </div>

        <div className="border-t border-slate-200 pt-5 space-y-2">
          <h2 className="text-lg font-semibold text-slate-900">
            03. Tips for scanning photos
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            If an uploaded image fails to scan, crop closer around the QR code while leaving a small white border, reduce glare or shadows, and make sure the image is not heavily blurred.
          </p>
        </div>
      </section>

      <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">
            Want to create your own QR code?
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Generate codes for websites, Wi-Fi, contacts, email, phone numbers, WhatsApp, and maps.
          </p>
        </div>
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
          className="px-4 py-2.5 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap shrink-0 text-center"
        >
          Go to Generator
        </a>
      </div>
    </div>
  );
}
