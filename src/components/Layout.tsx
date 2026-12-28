import { useState, useEffect, type ReactNode } from 'react';
import { Menu, X } from 'lucide-react';
import {
  SITE_CONFIG,
  PAGE_META,
  NOT_FOUND_META,
  getCanonicalOrigin,
} from '../config/siteConfig';

export type CookieConsentValue = 'accepted' | 'essential' | null;

interface LayoutProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  cookieConsent: CookieConsentValue;
  onCookieChoice: (value: Exclude<CookieConsentValue, null>) => void;
  children: ReactNode;
}

const NAV_LINKS = [
  { label: 'Generator', path: '/' },
  { label: 'Scanner', path: '/scanner' },
  { label: 'Guides', path: '/guides' },
  { label: 'FAQ', path: '/faq' },
  { label: 'Contact', path: '/contact' },
];

export function Layout({
  currentPath,
  onNavigate,
  cookieConsent,
  onCookieChoice,
  children,
}: LayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Sync page title, description, OpenGraph, and canonical URL on route changes
  useEffect(() => {
    const meta = PAGE_META[currentPath] || NOT_FOUND_META;
    document.title = meta.title;

    const setMeta = (selector: string, content: string) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute('content', content);
    };

    setMeta('meta[name="description"]', meta.description);
    setMeta('meta[property="og:title"]', meta.title);
    setMeta('meta[property="og:description"]', meta.description);
    setMeta('meta[name="twitter:title"]', meta.title);
    setMeta('meta[name="twitter:description"]', meta.description);

    const origin = getCanonicalOrigin();
    if (origin) {
      let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
      if (!canonical) {
        canonical = document.createElement('link');
        canonical.rel = 'canonical';
        document.head.appendChild(canonical);
      }
      canonical.href = `${origin}${meta.path === '/' ? '/' : meta.path}`;
    }
  }, [currentPath]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(path);
  };

  return (
    <div
      className={`min-h-screen flex flex-col bg-white text-slate-900 overflow-x-clip ${
        cookieConsent === null ? 'pb-32 sm:pb-24' : ''
      }`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-blue-700 focus:text-white focus:rounded-lg focus:text-sm focus:font-medium"
      >
        Skip to main content
      </a>

      {/* Header: strict 3-zone single-row contract */}
      <header className="sticky top-0 z-[60] bg-white/95 backdrop-blur-sm border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Brand wordmark */}
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            className="flex items-center gap-2.5 text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              className="shrink-0 text-blue-700"
            >
              <rect x="2" y="2" width="8" height="8" rx="1.5" stroke="currentColor" strokeWidth="2" />
              <rect x="4.75" y="4.75" width="2.5" height="2.5" fill="currentColor" />
              <rect x="14" y="2" width="8" height="8" rx="1.5" stroke="currentColor" strokeWidth="2" />
              <rect x="16.75" y="4.75" width="2.5" height="2.5" fill="currentColor" />
              <rect x="2" y="14" width="8" height="8" rx="1.5" stroke="currentColor" strokeWidth="2" />
              <rect x="4.75" y="16.75" width="2.5" height="2.5" fill="currentColor" />
              <rect x="14" y="14" width="3" height="3" fill="currentColor" />
              <rect x="19" y="14" width="3" height="3" fill="currentColor" />
              <rect x="14" y="19" width="3" height="3" fill="currentColor" />
              <rect x="19" y="19" width="3" height="3" fill="currentColor" />
            </svg>
            <span>{SITE_CONFIG.brandName}</span>
          </a>

          {/* Zone 2: Clean single-line text nav links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
          >
            {NAV_LINKS.map((item) => {
              const active = currentPath === item.path;
              return (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => handleLinkClick(e, item.path)}
                  aria-current={active ? 'page' : undefined}
                  className={`whitespace-nowrap shrink-0 py-1 transition-colors border-b-2 ${
                    active
                      ? 'text-blue-700 border-blue-700'
                      : 'border-transparent hover:text-slate-900 hover:border-slate-300'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single primary action (desktop) + menu button (mobile) */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href={currentPath === '/' ? '/scanner' : '/'}
              onClick={(e) => handleLinkClick(e, currentPath === '/' ? '/scanner' : '/')}
              className="hidden md:inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              {currentPath === '/' ? 'Scan QR Code' : 'Create QR Code'}
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 min-h-[44px] min-w-[44px] rounded-lg text-slate-700 hover:bg-slate-100 transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile navigation drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile Navigation"
            className="md:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-1"
          >
            {[
              ...NAV_LINKS,
              { label: 'Help & Support', path: '/help' },
              { label: 'About Us', path: '/about' },
              { label: 'Privacy Policy', path: '/privacy-policy' },
              { label: 'Terms & Conditions', path: '/terms' },
              { label: 'Disclaimer', path: '/disclaimer' },
              { label: 'Cookie Policy', path: '/cookie-policy' },
            ].map((item) => {
              const active = currentPath === item.path;
              return (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => handleLinkClick(e, item.path)}
                  className={`block px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    active
                      ? 'bg-blue-50 text-blue-800'
                      : 'text-slate-700 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
        )}
      </header>

      {/* Main Content */}
      <main id="main-content" className="flex-1 w-full">
        {children}
      </main>

      {/* Quiet, structured Footer with all required page links */}
      <footer className="bg-slate-50 border-t border-slate-200 mt-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
            <div className="sm:col-span-2 lg:col-span-1">
              <a
                href="/"
                onClick={(e) => handleLinkClick(e, '/')}
                className="inline-flex items-center gap-2 text-base font-bold text-slate-900"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                  className="text-blue-700"
                >
                  <rect x="2" y="2" width="8" height="8" rx="1.5" stroke="currentColor" strokeWidth="2" />
                  <rect x="14" y="2" width="8" height="8" rx="1.5" stroke="currentColor" strokeWidth="2" />
                  <rect x="2" y="14" width="8" height="8" rx="1.5" stroke="currentColor" strokeWidth="2" />
                  <rect x="14" y="14" width="3" height="3" fill="currentColor" />
                  <rect x="19" y="19" width="3" height="3" fill="currentColor" />
                </svg>
                <span>{SITE_CONFIG.brandName}</span>
              </a>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 max-w-xs">
                Browser-based QR code generation and scanning. No account required, and your QR content stays on your device.
              </p>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-slate-900">Tools</h3>
              <ul className="mt-3 space-y-2.5 text-sm text-slate-600">
                <li>
                  <a href="/" onClick={(e) => handleLinkClick(e, '/')} className="hover:text-blue-700 transition-colors">
                    QR Code Generator
                  </a>
                </li>
                <li>
                  <a href="/scanner" onClick={(e) => handleLinkClick(e, '/scanner')} className="hover:text-blue-700 transition-colors">
                    QR Code Scanner
                  </a>
                </li>
                <li>
                  <a href="/guides" onClick={(e) => handleLinkClick(e, '/guides')} className="hover:text-blue-700 transition-colors">
                    QR Guides &amp; Tutorials
                  </a>
                </li>
                <li>
                  <a href="/help" onClick={(e) => handleLinkClick(e, '/help')} className="hover:text-blue-700 transition-colors">
                    Help &amp; Support
                  </a>
                </li>
                <li>
                  <a href="/faq" onClick={(e) => handleLinkClick(e, '/faq')} className="hover:text-blue-700 transition-colors">
                    FAQ
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-slate-900">Company</h3>
              <ul className="mt-3 space-y-2.5 text-sm text-slate-600">
                <li>
                  <a href="/about" onClick={(e) => handleLinkClick(e, '/about')} className="hover:text-blue-700 transition-colors">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="/contact" onClick={(e) => handleLinkClick(e, '/contact')} className="hover:text-blue-700 transition-colors">
                    Contact Us
                  </a>
                </li>
                <li>
                  <a href="/sitemap.xml" className="hover:text-blue-700 transition-colors">
                    Sitemap (XML)
                  </a>
                </li>
                <li>
                  <a href="/robots.txt" className="hover:text-blue-700 transition-colors">
                    Robots.txt
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-slate-900">Legal &amp; Privacy</h3>
              <ul className="mt-3 space-y-2.5 text-sm text-slate-600">
                <li>
                  <a href="/privacy-policy" onClick={(e) => handleLinkClick(e, '/privacy-policy')} className="hover:text-blue-700 transition-colors">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="/terms" onClick={(e) => handleLinkClick(e, '/terms')} className="hover:text-blue-700 transition-colors">
                    Terms &amp; Conditions
                  </a>
                </li>
                <li>
                  <a href="/disclaimer" onClick={(e) => handleLinkClick(e, '/disclaimer')} className="hover:text-blue-700 transition-colors">
                    Disclaimer
                  </a>
                </li>
                <li>
                  <a href="/cookie-policy" onClick={(e) => handleLinkClick(e, '/cookie-policy')} className="hover:text-blue-700 transition-colors">
                    Cookie Policy
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-slate-500">
            <p suppressHydrationWarning>
              &copy; {new Date().getFullYear()} {SITE_CONFIG.brandName}. All
              rights reserved.
            </p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <span>Last updated: {SITE_CONFIG.lastUpdated}</span>
              <span aria-hidden="true">·</span>
              <a
                href="/cookie-policy"
                onClick={(e) => handleLinkClick(e, '/cookie-policy')}
                className="underline underline-offset-2 hover:text-slate-800"
              >
                Manage cookie preferences
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Compact Cookie Consent Banner (respects mobile viewport height budget) */}
      {cookieConsent === null && !mobileMenuOpen && (
        <aside
          aria-label="Cookie preferences"
          className="fixed bottom-0 inset-x-0 z-50 bg-white border-t border-slate-200 shadow-lg"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <p className="text-xs sm:text-sm text-slate-700 leading-snug">
              We use essential storage for your preferences. Optional advertising cookies are only enabled if you accept.{' '}
              <a
                href="/cookie-policy"
                onClick={(e) => handleLinkClick(e, '/cookie-policy')}
                className="text-blue-700 underline underline-offset-2 hover:text-blue-900 whitespace-nowrap"
              >
                Cookie Policy
              </a>
            </p>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => onCookieChoice('essential')}
                className="px-3.5 py-2 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap"
              >
                Essential Only
              </button>
              <button
                type="button"
                onClick={() => onCookieChoice('accepted')}
                className="px-3.5 py-2 text-xs font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap"
              >
                Accept All
              </button>
            </div>
          </div>
        </aside>
      )}
    </div>
  );
}
