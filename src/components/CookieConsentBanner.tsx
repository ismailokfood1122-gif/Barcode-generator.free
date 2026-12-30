import { useState, useEffect } from 'react';
import { X, ShieldCheck } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import {
  createCookiePreferences,
  type CookieConsentValue,
  type CookiePreferences,
} from '../utils/consentManager';

interface CookieConsentBannerProps {
  cookieConsent: CookieConsentValue;
  preferencesOpen: boolean;
  onOpenPreferences: () => void;
  onClosePreferences: () => void;
  onSavePreferences: (prefs: CookiePreferences) => void;
  onNavigate: (path: string) => void;
}

export function CookieConsentBanner({
  cookieConsent,
  preferencesOpen,
  onOpenPreferences,
  onClosePreferences,
  onSavePreferences,
  onNavigate,
}: CookieConsentBannerProps) {
  const [analyticsEnabled, setAnalyticsEnabled] = useState(false);
  const [advertisingEnabled, setAdvertisingEnabled] = useState(false);

  // Sync draft toggles whenever the customize dialog opens
  useEffect(() => {
    if (preferencesOpen) {
      setAnalyticsEnabled(Boolean(cookieConsent?.analytics));
      setAdvertisingEnabled(Boolean(cookieConsent?.advertising));
    }
  }, [preferencesOpen, cookieConsent]);

  // Allow closing the customize dialog with Escape
  useEffect(() => {
    if (!preferencesOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClosePreferences();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [preferencesOpen, onClosePreferences]);

  const handleAcceptAll = () => {
    onSavePreferences(createCookiePreferences(true, true));
    onClosePreferences();
  };

  const handleRejectNonEssential = () => {
    onSavePreferences(createCookiePreferences(false, false));
    onClosePreferences();
  };

  const handleSaveCustom = () => {
    onSavePreferences(createCookiePreferences(analyticsEnabled, advertisingEnabled));
    onClosePreferences();
  };

  const handlePolicyClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    onClosePreferences();
    onNavigate('/cookie-policy');
  };

  return (
    <>
      {/* Customize Preferences Dialog */}
      {preferencesOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-900/50 p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cookie-preferences-title"
        >
          <div className="w-full max-w-lg bg-white rounded-t-2xl sm:rounded-2xl shadow-xl border border-slate-200 max-h-[88vh] flex flex-col overflow-hidden">
            <div className="flex items-start justify-between gap-4 px-5 py-4 border-b border-slate-200">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-5 h-5 text-blue-700 shrink-0" aria-hidden="true" />
                <h2 id="cookie-preferences-title" className="text-base sm:text-lg font-bold text-slate-900">
                  Cookie Preferences
                </h2>
              </div>
              <button
                type="button"
                onClick={onClosePreferences}
                aria-label="Close cookie preferences"
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="px-5 py-4 space-y-4 overflow-y-auto text-sm text-slate-700 leading-relaxed">
              <p>
                Choose which optional cookies and third-party scripts you allow on {SITE_CONFIG.brandName}. Optional analytics and advertising scripts do not load until you enable them below.
              </p>

              {/* Category 1: Essential */}
              <div className="border border-slate-200 rounded-xl p-4 bg-slate-50">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <h3 className="font-semibold text-slate-900">Essential Storage</h3>
                    <p className="text-xs text-slate-600 mt-1">
                      Stores only your cookie preference in your browser. QR codes and scanned data stay on your device and are never saved in cookies.
                    </p>
                  </div>
                  <span className="text-xs font-semibold text-emerald-800 whitespace-nowrap shrink-0">
                    Always Active
                  </span>
                </div>
              </div>

              {/* Category 2: Analytics */}
              <div className="border border-slate-200 rounded-xl p-4">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-semibold text-slate-900">Analytics &amp; Measurement</h3>
                    <p className="text-xs text-slate-600 mt-1">
                      Loads Google Tag Manager (<code className="font-mono text-[11px] bg-slate-100 px-1 py-0.5 rounded">{SITE_CONFIG.gtmContainerId}</code>) so any measurement tags configured in it can help us understand page usage.
                    </p>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={analyticsEnabled}
                    aria-label="Toggle Analytics & Measurement cookies"
                    onClick={() => setAnalyticsEnabled((prev) => !prev)}
                    className={`relative inline-flex h-7 w-12 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${
                      analyticsEnabled ? 'bg-blue-700' : 'bg-slate-300'
                    }`}
                  >
                    <span
                      className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform ${
                        analyticsEnabled ? 'translate-x-5' : 'translate-x-0.5'
                      }`}
                    />
                  </button>
                </div>
                <p className="mt-2 text-[11px] font-medium text-slate-500">
                  Status: {analyticsEnabled ? 'Allowed' : 'Blocked'}
                </p>
              </div>

              {/* Category 3: Advertising */}
              <div className="border border-slate-200 rounded-xl p-4">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-semibold text-slate-900">Advertising</h3>
                    <p className="text-xs text-slate-600 mt-1">
                      Loads Google AdSense (<code className="font-mono text-[11px] bg-slate-100 px-1 py-0.5 rounded">{SITE_CONFIG.adsensePublisherId}</code>) to support the free site with ads and ad-related cookies.
                    </p>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={advertisingEnabled}
                    aria-label="Toggle Advertising cookies"
                    onClick={() => setAdvertisingEnabled((prev) => !prev)}
                    className={`relative inline-flex h-7 w-12 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${
                      advertisingEnabled ? 'bg-blue-700' : 'bg-slate-300'
                    }`}
                  >
                    <span
                      className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform ${
                        advertisingEnabled ? 'translate-x-5' : 'translate-x-0.5'
                      }`}
                    />
                  </button>
                </div>
                <p className="mt-2 text-[11px] font-medium text-slate-500">
                  Status: {advertisingEnabled ? 'Allowed' : 'Blocked'}
                </p>
              </div>

              <p className="text-xs text-slate-500 leading-relaxed">
                If you previously enabled optional scripts and turn them off, reload the page to stop already-loaded scripts from running. Read full details in our{' '}
                <a
                  href="/cookie-policy"
                  onClick={handlePolicyClick}
                  className="text-blue-700 underline underline-offset-2 hover:text-blue-900"
                >
                  Cookie Policy
                </a>
                .
              </p>
            </div>

            <div className="px-5 py-4 border-t border-slate-200 bg-slate-50 flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-2.5">
              <button
                type="button"
                onClick={handleRejectNonEssential}
                className="w-full sm:w-auto min-h-[44px] px-4 py-2 text-sm font-medium text-slate-800 bg-white border border-slate-300 hover:bg-slate-100 rounded-lg transition-colors"
              >
                Reject Non-Essential
              </button>
              <div className="flex flex-col sm:flex-row gap-2.5 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={handleSaveCustom}
                  className="w-full sm:w-auto min-h-[44px] px-4 py-2 text-sm font-medium text-blue-800 bg-blue-50 border border-blue-200 hover:bg-blue-100 rounded-lg transition-colors"
                >
                  Save Preferences
                </button>
                <button
                  type="button"
                  onClick={handleAcceptAll}
                  className="w-full sm:w-auto min-h-[44px] px-4 py-2 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors"
                >
                  Accept All
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Initial Bottom Banner (only shown when no consent choice is saved and dialog is closed) */}
      {cookieConsent === null && !preferencesOpen && (
        <aside
          role="region"
          aria-label="Cookie consent"
          className="fixed bottom-0 inset-x-0 z-50 bg-white border-t border-slate-200 shadow-lg"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div className="space-y-1 max-w-2xl">
              <p className="text-sm font-semibold text-slate-900">Your Cookie Choices</p>
              <p className="text-xs sm:text-sm text-slate-600 leading-snug">
                We use essential browser storage to remember your choice (QR data stays on your device). Optional analytics (Google Tag Manager) and advertising (Google AdSense) cookies stay off unless you allow them.{' '}
                <a
                  href="/cookie-policy"
                  onClick={handlePolicyClick}
                  className="text-blue-700 underline underline-offset-2 hover:text-blue-900 whitespace-nowrap"
                >
                  Cookie Policy
                </a>
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 lg:flex lg:items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={onOpenPreferences}
                className="min-h-[44px] px-4 py-2 text-xs sm:text-sm font-medium text-slate-800 bg-white border border-slate-300 hover:border-slate-500 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap"
              >
                Customize
              </button>
              <button
                type="button"
                onClick={handleRejectNonEssential}
                className="min-h-[44px] px-4 py-2 text-xs sm:text-sm font-medium text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap"
              >
                Reject Non-Essential
              </button>
              <button
                type="button"
                onClick={handleAcceptAll}
                className="min-h-[44px] px-4 py-2 text-xs sm:text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap"
              >
                Accept All
              </button>
            </div>
          </div>
        </aside>
      )}
    </>
  );
}
