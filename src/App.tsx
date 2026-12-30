import { useState, useEffect, useCallback, lazy, Suspense } from 'react';
import { Layout, type CookieConsentValue, type CookiePreferences } from './components/Layout';
import { HomePage } from './pages/HomePage';
import {
  readSavedConsent,
  saveConsentPreferences,
  applyConsentAndLoadTags,
  openFundingChoicesIfAvailable,
} from './utils/consentManager';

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

  const [cookieConsent, setCookieConsent] = useState<CookieConsentValue>(() => readSavedConsent());
  const [preferencesOpen, setPreferencesOpen] = useState(false);

  // Apply previously saved consent on mount (loads GTM / AdSense only if already granted)
  useEffect(() => {
    if (cookieConsent) {
      applyConsentAndLoadTags(cookieConsent);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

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

  const handleSavePreferences = useCallback((prefs: CookiePreferences) => {
    setCookieConsent(prefs);
    saveConsentPreferences(prefs);
    applyConsentAndLoadTags(prefs);
  }, []);

  const handleOpenPreferences = useCallback(() => {
    if (!openFundingChoicesIfAvailable()) {
      setPreferencesOpen(true);
    }
  }, []);

  const handleClosePreferences = useCallback(() => {
    setPreferencesOpen(false);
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
            onSavePreferences={handleSavePreferences}
            onOpenPreferences={handleOpenPreferences}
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
      preferencesOpen={preferencesOpen}
      onOpenPreferences={handleOpenPreferences}
      onClosePreferences={handleClosePreferences}
      onSavePreferences={handleSavePreferences}
    >
      <Suspense fallback={<PageLoadingFallback />}>
        {renderPage()}
      </Suspense>
    </Layout>
  );
}
