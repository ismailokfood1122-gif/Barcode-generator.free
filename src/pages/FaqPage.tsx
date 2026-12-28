import { useState } from 'react';
import { ChevronDown, Search } from 'lucide-react';
import { AdSlot } from '../components/AdSlot';
import type { CookieConsentValue } from '../components/Layout';

interface FaqItem {
  category: string;
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    category: 'Generator',
    question: 'Do QR codes created on QR Smart Hub expire?',
    answer:
      'No. Every QR code created here is a static QR code. Your URL, text, phone number, email, Wi-Fi login, WhatsApp link, vCard, or map query is encoded directly into the pattern itself. It never relies on a redirecting server, so it will keep working as long as the destination link or service exists.',
  },
  {
    category: 'Generator',
    question: 'Can I edit a QR code after printing it?',
    answer:
      'Static QR codes cannot be edited once downloaded or printed because the destination data is baked into the squares. If you link to a page on your own website (for example, /menu), you can update the page content at that URL anytime without reprinting the code.',
  },
  {
    category: 'Generator',
    question: 'Do I need to create an account or pay to download SVG files?',
    answer:
      'No registration is required. You can generate and download QR codes in PNG, JPG, and lossless vector SVG formats directly in your browser without creating an account.',
  },
  {
    category: 'Generator',
    question: 'What is the difference between PNG, JPG, and SVG?',
    answer:
      'PNG is best for websites, presentations, documents, and messaging apps because it keeps sharp module edges without compression blur. JPG is useful if an older app only accepts JPEG images. SVG is a scalable vector format ideal for commercial printing, banners, packaging, and graphic design software because it stays crisp at any physical size.',
  },
  {
    category: 'Customization',
    question: 'Why did Error Correction change to High (30%) when I added a logo?',
    answer:
      'Placing a logo in the center covers some of the data squares inside the QR code. Switching to Level H error correction adds redundant recovery data (up to 30%), allowing standard smartphone cameras to decode the symbol cleanly even with the center image present.',
  },
  {
    category: 'Customization',
    question: 'Why does the generator warn me about low contrast colors?',
    answer:
      'Phone cameras detect QR patterns by measuring brightness difference between dark modules and a light background. Low-contrast combinations (like yellow on white or light gray on cream) fail to scan in dim light or on older devices. Stick to dark foreground colors on a white or very pale background.',
  },
  {
    category: 'Customization',
    question: 'How long can a text or vCard QR code be?',
    answer:
      'The QR standard supports large payloads (up to several thousand characters), but longer content creates much denser grids with tiny squares. For fast, reliable camera scanning—especially when printed small—keep URLs concise and include only essential fields in vCard contact cards.',
  },
  {
    category: 'Scanner',
    question: 'Why does the scanner ask for camera permission?',
    answer:
      'Web browsers require explicit user permission before granting any site access to your device camera. QR Smart Hub only requests camera access when you click "Allow Camera & Scan". Video frames are decoded locally in your browser memory and are never uploaded or recorded.',
  },
  {
    category: 'Scanner',
    question: 'What if my device has no camera or blocks camera access?',
    answer:
      'Switch to the "Upload Image" tab inside the QR Code Scanner. You can drag and drop or select a saved photo or screenshot (PNG, JPG, WebP, or GIF) to decode it locally.',
  },
  {
    category: 'Scanner',
    question: 'How do I know if a scanned link is safe to open?',
    answer:
      'Always read the full domain name shown in the result panel before clicking Open Link. Watch for lookalike spellings or unexpected redirects. Our scanner automatically blocks dangerous link schemes such as javascript: and data:.',
  },
  {
    category: 'Privacy',
    question: 'Are my Wi-Fi passwords or vCard contact details saved on a server?',
    answer:
      'No. All QR generation and image/camera scanning runs entirely inside your browser using JavaScript. Your Wi-Fi credentials, phone numbers, emails, and logos are never transmitted to or stored on QR Smart Hub servers.',
  },
  {
    category: 'Legal & Ads',
    question: 'Can I use these QR codes for commercial business purposes?',
    answer:
      'Yes, you may use the static QR codes you create on menus, flyers, product packaging, signs, and business cards. Make sure you have the rights to any custom logo image you upload and always verify the printed code works across multiple phones before mass production.',
  },
  {
    category: 'Legal & Ads',
    question: 'Does QR Smart Hub use analytics or advertising cookies?',
    answer:
      'Essential browser storage is used strictly to remember your cookie banner preference. This website also integrates Google Tag Manager and Google AdSense scripts for measurement and advertising; you can review full disclosures and update your cookie preference anytime in our Cookie Policy and Privacy Policy.',
  },
];

const CATEGORIES = ['All', 'Generator', 'Customization', 'Scanner', 'Privacy', 'Legal & Ads'];

interface FaqPageProps {
  onNavigate: (path: string) => void;
  cookieConsent: CookieConsentValue;
}

export function FaqPage({ onNavigate, cookieConsent }: FaqPageProps) {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const filtered = FAQ_ITEMS.filter((item) => {
    const matchesCat = activeCategory === 'All' || item.category === activeCategory;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      item.question.toLowerCase().includes(q) ||
      item.answer.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ_ITEMS.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <header className="space-y-3">
        <h1 className="text-[clamp(2rem,3.6vw,2.75rem)] font-bold tracking-tight text-slate-900 leading-[1.15]">
          Frequently Asked Questions
        </h1>
        <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
          Clear answers about generating static QR codes, adding logos, print formats, camera scanning, and privacy.
        </p>
      </header>

      {/* Search + Category Filter */}
      <div className="space-y-4">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setOpenIndex(null);
            }}
            placeholder="Search questions (e.g., SVG, Wi-Fi, camera, logo)..."
            aria-label="Search frequently asked questions"
            className="w-full pl-10 pr-4 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter questions by topic">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => {
                setActiveCategory(category);
                setOpenIndex(null);
              }}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${
                activeCategory === category
                  ? 'bg-blue-700 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Accordion List */}
      <div className="border border-slate-200 rounded-2xl divide-y divide-slate-200 bg-white overflow-hidden">
        {filtered.length === 0 ? (
          <div className="p-8 text-center text-sm text-slate-600">
            No questions matched &ldquo;{query}&rdquo;. Try a different search term or visit our{' '}
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/contact');
              }}
              className="text-blue-700 underline underline-offset-2"
            >
              Contact page
            </a>
            .
          </div>
        ) : (
          filtered.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.question}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${idx}`}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full px-5 sm:px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors"
                >
                  <div>
                    <span className="block text-xs text-slate-500 mb-0.5">{item.category}</span>
                    <span className="text-sm sm:text-base font-semibold text-slate-900">
                      {item.question}
                    </span>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-500 shrink-0 transition-transform duration-150 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                <div
                  id={`faq-answer-${idx}`}
                  aria-hidden={!isOpen}
                  className={
                    isOpen
                      ? 'px-5 sm:px-6 pb-5 pt-0.5 text-sm text-slate-700 leading-relaxed'
                      : 'hidden'
                  }
                >
                  {item.answer}
                </div>
              </div>
            );
          })
        )}
      </div>

      <AdSlot cookieConsent={cookieConsent} label="Advertisement" />

      <div className="text-sm text-slate-600 text-center">
        Looking for detailed tutorials? Read our{' '}
        <a
          href="/guides"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/guides');
          }}
          className="text-blue-700 underline underline-offset-2"
        >
          QR Code Guides &amp; Tutorials
        </a>
        .
      </div>
    </div>
  );
}
