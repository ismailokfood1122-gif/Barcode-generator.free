import { useState, useEffect, useCallback } from 'react';
import { Layout, type CookieConsentValue } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { ScannerPage } from './pages/ScannerPage';
import { GuidesPage } from './pages/GuidesPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { FaqPage } from './pages/FaqPage';
import { HelpPage } from './pages/HelpPage';
import {
  PrivacyPolicyPage,
  TermsPage,
  DisclaimerPage,
  CookiePolicyPage,
} from './pages/LegalPages';
import { NotFoundPage } from './pages/NotFoundPage';
import { GuideArticlePage } from './pages/GuideArticlePage';
import { GUIDE_ARTICLES } from './data/guides';

const COOKIE_STORAGE_KEY = 'qr_smart_hub_cookie_consent';

// Google Consent Mode v2: defaults are set to denied in index.html before
// Google Tag Manager loads. This pushes an update when the visitor chooses
// (or when a saved choice is restored after mount).
function updateGoogleConsent(value: 'accepted' | 'essential') {
  if (typeof window === 'undefined') return;
  const w = window as unknown as {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  };
  w.dataLayer = w.dataLayer || [];
  const granted = value === 'accepted' ? 'granted' : 'denied';
  if (typeof w.gtag === 'function') {
    w.gtag('consent', 'update', {
      ad_storage: granted,
      ad_user_data: granted,
      ad_personalization: granted,
      analytics_storage: granted,
    });
  }
}

export const VALID_PATHS = new Set([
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
  ...GUIDE_ARTICLES.map((guide) => `/guides/${guide.slug}`),
]);

export function normalizePath(pathname: string): string {
  // Strip trailing slashes (except root). Unknown paths are preserved so
  // they render the Not Found page instead of silently showing the homepage.
  return pathname.replace(/\/+$/, '') || '/';
}

interface AppProps {
  initialPath?: string;
}

export default function App({ initialPath }: AppProps) {
  const [currentPath, setCurrentPath] = useState<string>(() => {
    if (initialPath) return normalizePath(initialPath);
    if (typeof window === 'undefined') return '/';
    return normalizePath(window.location.pathname);
  });

  // Start as null on server AND first client render so prerendered HTML
  // hydrates without mismatch; the saved choice loads right after mount.
  const [cookieConsent, setCookieConsent] =
    useState<CookieConsentValue>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(COOKIE_STORAGE_KEY);
      if (saved === 'accepted' || saved === 'essential') {
        setCookieConsent(saved);
        updateGoogleConsent(saved);
      }
    } catch {
      // Storage unavailable
    }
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

  const handleCookieChoice = useCallback(
    (value: Exclude<CookieConsentValue, null>) => {
      setCookieConsent(value);
      updateGoogleConsent(value);
      try {
        window.localStorage.setItem(COOKIE_STORAGE_KEY, value);
      } catch {
        // Ignore storage errors
      }
    },
    []
  );

  const renderPage = () => {
    const guideArticle = GUIDE_ARTICLES.find(
      (guide) => currentPath === `/guides/${guide.slug}`
    );
    if (guideArticle) {
      return (
        <GuideArticlePage
          article={guideArticle}
          onNavigate={handleNavigate}
          cookieConsent={cookieConsent}
        />
      );
    }
    switch (currentPath) {
      case '/scanner':
        return (
          <ScannerPage
            onNavigate={handleNavigate}
            cookieConsent={cookieConsent}
          />
        );
      case '/guides':
        return (
          <GuidesPage
            onNavigate={handleNavigate}
            cookieConsent={cookieConsent}
          />
        );
      case '/about':
        return <AboutPage onNavigate={handleNavigate} />;
      case '/contact':
        return <ContactPage />;
      case '/faq':
        return (
          <FaqPage onNavigate={handleNavigate} cookieConsent={cookieConsent} />
        );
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
        return (
          <HomePage onNavigate={handleNavigate} cookieConsent={cookieConsent} />
        );
      default:
        return <NotFoundPage onNavigate={handleNavigate} />;
    }
  };

  return (
    <Layout
      currentPath={currentPath}
      onNavigate={handleNavigate}
      cookieConsent={cookieConsent}
      onCookieChoice={handleCookieChoice}
    >
      {renderPage()}
    </Layout>
  );
}
