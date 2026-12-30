import { useState, useEffect, useCallback, lazy, Suspense } from 'react';
import { Layout, type CookieConsentValue } from './components/Layout';
import { HomePage } from './pages/HomePage';

// Lazy-load secondary routes to improve initial Home page load speed
const ScannerPage = lazy(() =>
  import('./pages/ScannerPage').then((m) => ({ default: m.ScannerPage }))
);
const GuidesPage = lazy(() =>
  import('./pages/GuidesPage').then((m) => ({ default: m.GuidesPage }))
);
const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const FaqPage = lazy(() =>
  import('./pages/FaqPage').then((m) => ({ default: m.FaqPage }))
);
const HelpPage = lazy(() =>
  import('./pages/HelpPage').then((m) => ({ default: m.HelpPage }))
);
const PrivacyPolicyPage = lazy(() =>
  import('./pages/LegalPages').then((m) => ({ default: m.PrivacyPolicyPage }))
);
const TermsPage = lazy(() =>
  import('./pages/LegalPages').then((m) => ({ default: m.TermsPage }))
);
const DisclaimerPage = lazy(() =>
  import('./pages/LegalPages').then((m) => ({ default: m.DisclaimerPage }))
);
const CookiePolicyPage = lazy(() =>
  import('./pages/LegalPages').then((m) => ({ default: m.CookiePolicyPage }))
);

const COOKIE_STORAGE_KEY = 'qr_smart_hub_cookie_consent';

const VALID_PATHS = new Set([
  '/',
  '/scanner',
  '/guides',
  '/about',
  '/contact',
  '/faq',
  '/help',
  '/privacy-policy',
  '/terms',
  '/disclaimer',
  '/cookie-policy',
]);

function normalizePath(pathname: string): string {
  const cleaned = pathname.replace(/\/+$/, '') || '/';
  if (cleaned === '/contact-us') return '/contact';
  return VALID_PATHS.has(cleaned) ? cleaned : '/';
}

function PageLoadingFallback() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16 text-center text-sm text-slate-500">
      Loading page...
    </div>
  );
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() => {
    if (typeof window === 'undefined') return '/';
    return normalizePath(window.location.pathname);
  });

  const [cookieConsent, setCookieConsent] = useState<CookieConsentValue>(() => {
    if (typeof window === 'undefined') return null;
    try {
      const saved = window.localStorage.getItem(COOKIE_STORAGE_KEY);
      if (saved === 'accepted' || saved === 'essential') return saved;
    } catch {
      // Storage unavailable
    }
    return null;
  });

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleNavigate = useCallback((path: string) => {
    const target = normalizePath(path);
    if (target !== window.location.pathname) {
      window.history.pushState({}, '', target);
    }
    setCurrentPath(target);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleCookieChoice = useCallback((value: Exclude<CookieConsentValue, null>) => {
    setCookieConsent(value);
    try {
      window.localStorage.setItem(COOKIE_STORAGE_KEY, value);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const renderPage = () => {
    switch (currentPath) {
      case '/scanner':
        return <ScannerPage onNavigate={handleNavigate} cookieConsent={cookieConsent} />;
      case '/guides':
        return <GuidesPage onNavigate={handleNavigate} cookieConsent={cookieConsent} />;
      case '/about':
        return <AboutPage onNavigate={handleNavigate} />;
      case '/contact':
        return <ContactPage />;
      case '/faq':
        return <FaqPage onNavigate={handleNavigate} cookieConsent={cookieConsent} />;
      case '/help':
        return <HelpPage onNavigate={handleNavigate} />;
      case '/privacy-policy':
        return <PrivacyPolicyPage onNavigate={handleNavigate} />;
      case '/terms':
        return <TermsPage onNavigate={handleNavigate} />;
      case '/disclaimer':
        return <DisclaimerPage />;
      case '/cookie-policy':
        return (
          <CookiePolicyPage
            cookieConsent={cookieConsent}
            onCookieChoice={handleCookieChoice}
          />
        );
      case '/':
      default:
        return <HomePage onNavigate={handleNavigate} cookieConsent={cookieConsent} />;
    }
  };

  return (
    <Layout
      currentPath={currentPath}
      onNavigate={handleNavigate}
      cookieConsent={cookieConsent}
      onCookieChoice={handleCookieChoice}
    >
      <Suspense fallback={<PageLoadingFallback />}>
        {renderPage()}
      </Suspense>
    </Layout>
  );
}
