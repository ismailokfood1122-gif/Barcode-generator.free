import { GUIDE_ARTICLES } from '../data/guides';

export const SITE_CONFIG = {
  brandName: 'QR Smart Hub',
  tagline: 'Free browser-based QR code generator and scanner.',
  siteUrl:
    (import.meta.env.VITE_SITE_URL as string | undefined)?.trim() ||
    'https://barcode-generator-free.vercel.app',
  contactEmail:
    (import.meta.env.VITE_CONTACT_EMAIL as string | undefined)?.trim() ||
    'Tiktokfistvarljani@gmail.com',
  adsenseClient:
    (import.meta.env.VITE_GOOGLE_ADSENSE_CLIENT as string | undefined)?.trim() || '',
  gtmContainerId: 'GTM-P5XPQM3D',
  adsensePublisherId: 'ca-pub-3549005734468126',
  lastUpdated: 'December 27, 2026',
  operatorName: 'QR Smart Hub Team',
};

export interface PageMeta {
  path: string;
  title: string;
  description: string;
}

export const PAGE_META: Record<string, PageMeta> = {
  '/': {
    path: '/',
    title: 'QR Smart Hub – Free QR Code Generator & Scanner',
    description:
      'Create custom QR codes for URLs, Wi-Fi, vCards, WhatsApp, email, phone, and Google Maps. Add a logo, customize colors, scan codes, and download PNG, JPG, or SVG.',
  },
  '/scanner': {
    path: '/scanner',
    title: 'QR Code Scanner – Camera & Image Upload | QR Smart Hub',
    description:
      'Scan QR codes directly in your browser using your device camera or by uploading an image. Inspect links safely before opening and copy decoded text with one click.',
  },
  '/guides': {
    path: '/guides',
    title: 'QR Code Guides & Tutorials | QR Smart Hub',
    description:
      'Detailed tutorials on static vs. dynamic QR codes, print resolution and sizing, error correction levels, logo placement, safe scanning, and real-world business setups.',
  },
  '/about': {
    path: '/about',
    title: 'About Us | QR Smart Hub',
    description:
      'Learn how QR Smart Hub provides free, browser-based QR code creation and scanning tools without requiring accounts or storing your encoded content on our servers.',
  },
  '/contact': {
    path: '/contact',
    title: 'Contact Us | QR Smart Hub',
    description:
      'Contact the QR Smart Hub Team directly by email at Tiktokfistvarljani@gmail.com for support, feedback, bug reports, or privacy inquiries.',
  },
  '/faq': {
    path: '/faq',
    title: 'Frequently Asked Questions | QR Smart Hub',
    description:
      'Find answers to common questions about QR code formats, expiration, print resolution, logos, error correction, camera scanning permissions, and privacy.',
  },
  '/help': {
    path: '/help',
    title: 'Help & Support Guide | QR Smart Hub',
    description:
      'Step-by-step instructions for generating, styling, exporting, printing, and scanning QR codes with QR Smart Hub, plus troubleshooting tips.',
  },
  '/privacy-policy': {
    path: '/privacy-policy',
    title: 'Privacy Policy | QR Smart Hub',
    description:
      'Accurate privacy policy explaining local in-browser QR processing, camera usage, direct email support, Google Tag Manager, cookies, and Google AdSense disclosures.',
  },
  '/terms': {
    path: '/terms',
    title: 'Terms and Conditions | QR Smart Hub',
    description:
      'Terms and conditions governing use of the QR Smart Hub website, QR generator, scanner, acceptable use, and liability limitations.',
  },
  '/disclaimer': {
    path: '/disclaimer',
    title: 'Disclaimer | QR Smart Hub',
    description:
      'Important disclaimer regarding user-generated QR codes, third-party destination links, print verification, and external service availability.',
  },
  '/cookie-policy': {
    path: '/cookie-policy',
    title: 'Cookie Policy | QR Smart Hub',
    description:
      'Detailed explanation of essential local storage preferences, optional advertising and measurement cookies, and how to manage consent on QR Smart Hub.',
  },
  ...Object.fromEntries(
    GUIDE_ARTICLES.map((guide) => [
      `/guides/${guide.slug}`,
      {
        path: `/guides/${guide.slug}`,
        title: guide.title,
        description: guide.description,
      },
    ])
  ),
};

export const NOT_FOUND_META: PageMeta = {
  path: '/404',
  title: 'Page Not Found | QR Smart Hub',
  description:
    'The page you are looking for does not exist on QR Smart Hub. Create or scan a QR code, or browse our QR code guides.',
};

export function getCanonicalOrigin(): string {
  if (SITE_CONFIG.siteUrl) {
    return SITE_CONFIG.siteUrl.replace(/\/+$/, '');
  }
  if (typeof window !== 'undefined' && window.location.origin) {
    return window.location.origin;
  }
  return '';
}
