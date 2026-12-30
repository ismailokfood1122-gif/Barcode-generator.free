import { SITE_CONFIG } from '../config/siteConfig';

export const COOKIE_STORAGE_KEY = 'qr_smart_hub_cookie_consent';
export const CONSENT_VERSION = 2;

export interface CookiePreferences {
  essential: true;
  analytics: boolean;
  advertising: boolean;
  updatedAt: string;
  version: number;
}

/**
 * Shared consent value type passed through Layout and page components.
 * Supports null when the visitor has not made a choice yet.
 */
export type CookieConsentValue = CookiePreferences | null;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    adsbygoogle?: unknown[];
    googlefc?: {
      showRevocationMessage?: () => void;
    };
  }
}

export function createCookiePreferences(
  analytics: boolean,
  advertising: boolean
): CookiePreferences {
  return {
    essential: true,
    analytics,
    advertising,
    updatedAt: new Date().toISOString(),
    version: CONSENT_VERSION,
  };
}

export const ESSENTIAL_ONLY_PREFERENCES: CookiePreferences = {
  essential: true,
  analytics: false,
  advertising: false,
  updatedAt: '',
  version: CONSENT_VERSION,
};

export function hasAdvertisingConsent(consent: CookieConsentValue): boolean {
  return Boolean(consent && consent.advertising === true);
}

export function hasAnalyticsConsent(consent: CookieConsentValue): boolean {
  return Boolean(consent && consent.analytics === true);
}

export function readSavedConsent(): CookieConsentValue {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(COOKIE_STORAGE_KEY);
    if (!raw) return null;

    // Migrate legacy string format from v1
    if (raw === 'accepted') {
      return createCookiePreferences(true, true);
    }
    if (raw === 'essential') {
      return createCookiePreferences(false, false);
    }

    const parsed = JSON.parse(raw) as Partial<CookiePreferences> | null;
    if (
      parsed &&
      typeof parsed === 'object' &&
      typeof parsed.analytics === 'boolean' &&
      typeof parsed.advertising === 'boolean'
    ) {
      return {
        essential: true,
        analytics: parsed.analytics,
        advertising: parsed.advertising,
        updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : new Date().toISOString(),
        version: CONSENT_VERSION,
      };
    }
  } catch {
    // Storage unavailable or malformed JSON
  }
  return null;
}

export function saveConsentPreferences(prefs: CookiePreferences): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(COOKIE_STORAGE_KEY, JSON.stringify(prefs));
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}

function expireCookie(name: string): void {
  const host = window.location.hostname;
  const parts = host.split('.');
  const domains = ['', host, `.${host}`];
  if (parts.length > 2) {
    domains.push(`.${parts.slice(-2).join('.')}`);
  }
  for (const domain of domains) {
    const domainAttr = domain ? `; domain=${domain}` : '';
    document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domainAttr}`;
  }
}

function clearKnownOptionalCookies(clearAnalytics: boolean, clearAdvertising: boolean): void {
  if (typeof document === 'undefined' || !document.cookie) return;
  const cookieNames = document.cookie
    .split(';')
    .map((entry) => entry.split('=')[0].trim())
    .filter(Boolean);

  for (const name of cookieNames) {
    if (
      clearAnalytics &&
      (name === '_ga' || name === '_gid' || name.startsWith('_ga_') || name.startsWith('_gat'))
    ) {
      expireCookie(name);
    }
    if (
      clearAdvertising &&
      (name.startsWith('_gcl_') ||
        name === '__gads' ||
        name === '__gpi' ||
        name === '__eoi' ||
        name === 'IDE' ||
        name === 'DSID' ||
        name === 'FCNEC')
    ) {
      expireCookie(name);
    }
  }
}

function ensureGtag(): void {
  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== 'function') {
    window.gtag = (...args: unknown[]) => {
      window.dataLayer?.push(args);
    };
  }
}

function loadGtmIfNeeded(): void {
  const containerId = SITE_CONFIG.gtmContainerId;
  if (!containerId || !/^GTM-[A-Z0-9]+$/.test(containerId)) return;
  if (document.querySelector('script[data-consent-loader="gtm"]')) return;

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(containerId)}`;
  script.setAttribute('data-consent-loader', 'gtm');
  document.head.appendChild(script);
}

function loadAdSenseIfNeeded(): void {
  const client = SITE_CONFIG.adsenseClient || SITE_CONFIG.adsensePublisherId;
  if (!client || !/^ca-pub-\d{10,20}$/.test(client)) return;
  if (document.querySelector('script[data-consent-loader="adsense"]')) return;

  const script = document.createElement('script');
  script.async = true;
  script.crossOrigin = 'anonymous';
  script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(client)}`;
  script.setAttribute('data-consent-loader', 'adsense');
  document.head.appendChild(script);
}

/**
 * Updates Google Consent Mode v2 signals and loads GTM / AdSense ONLY when
 * the visitor explicitly grants consent for the corresponding category.
 */
export function applyConsentAndLoadTags(prefs: CookiePreferences): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  ensureGtag();
  window.gtag?.('consent', 'update', {
    analytics_storage: prefs.analytics ? 'granted' : 'denied',
    ad_storage: prefs.advertising ? 'granted' : 'denied',
    ad_user_data: prefs.advertising ? 'granted' : 'denied',
    ad_personalization: prefs.advertising ? 'granted' : 'denied',
  });

  if (prefs.analytics) {
    loadGtmIfNeeded();
  } else {
    clearKnownOptionalCookies(true, false);
  }

  if (prefs.advertising) {
    loadAdSenseIfNeeded();
  } else {
    clearKnownOptionalCookies(false, true);
  }
}

/**
 * Opens Google Funding Choices revocation message if the publisher has configured
 * Google's Privacy & messaging CMP inside their AdSense account dashboard.
 * Returns true if Funding Choices handled the request, otherwise false.
 */
export function openFundingChoicesIfAvailable(): boolean {
  if (
    typeof window !== 'undefined' &&
    typeof window.googlefc?.showRevocationMessage === 'function'
  ) {
    window.googlefc.showRevocationMessage();
    return true;
  }
  return false;
}
