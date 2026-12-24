import { useState, useEffect, useCallback } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { Layout, type CookieConsentValue } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { ScannerPage } from './pages/ScannerPage';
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

const COOKIE_STORAGE_KEY = 'qr_smart_hub_cookie_consent';

const VALID_PATHS = new Set([
  '/',
  '/scanner',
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
  return VALID_PATHS.has(cleaned) ? cleaned : '/';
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
    <>
      <Layout
        currentPath={currentPath}
        onNavigate={handleNavigate}
        cookieConsent={cookieConsent}
        onCookieChoice={handleCookieChoice}
      >
        {renderPage()}
      </Layout>
      <Analytics />
    </>
  );
}
