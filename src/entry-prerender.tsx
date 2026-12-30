import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Layout } from './components/Layout';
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
import { PAGE_META, getCanonicalOrigin } from './config/siteConfig';

export const PRERENDER_ROUTES = [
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
] as const;

export { PAGE_META, getCanonicalOrigin };

const noop = () => {};

function renderPage(routePath: string): React.ReactElement {
  switch (routePath) {
    case '/scanner':
      return <ScannerPage onNavigate={noop} cookieConsent="essential" />;
    case '/guides':
      return <GuidesPage onNavigate={noop} cookieConsent="essential" />;
    case '/about':
      return <AboutPage onNavigate={noop} />;
    case '/contact':
      return <ContactPage />;
    case '/faq':
      return <FaqPage onNavigate={noop} cookieConsent="essential" />;
    case '/help':
      return <HelpPage onNavigate={noop} />;
    case '/privacy-policy':
      return <PrivacyPolicyPage onNavigate={noop} />;
    case '/terms':
      return <TermsPage onNavigate={noop} />;
    case '/disclaimer':
      return <DisclaimerPage />;
    case '/cookie-policy':
      return <CookiePolicyPage cookieConsent="essential" onCookieChoice={noop} />;
    case '/':
    default:
      return <HomePage onNavigate={noop} cookieConsent="essential" />;
  }
}

export function renderRoute(routePath: string): string {
  return renderToStaticMarkup(
    <Layout
      currentPath={routePath}
      onNavigate={noop}
      cookieConsent="essential"
      onCookieChoice={noop}
    >
      {renderPage(routePath)}
    </Layout>
  );
}
