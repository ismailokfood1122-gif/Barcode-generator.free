import { useEffect, useRef } from 'react';
import { SITE_CONFIG } from '../config/siteConfig';
import type { CookieConsentValue } from './Layout';

interface AdSlotProps {
  slotId?: string;
  label?: string;
  format?: 'horizontal' | 'rectangle';
  cookieConsent: CookieConsentValue;
  className?: string;
}

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

export function AdSlot({
  slotId = '',
  label = 'Advertisement',
  format = 'horizontal',
  cookieConsent,
  className = '',
}: AdSlotProps) {
  const pushedRef = useRef(false);
  const client = SITE_CONFIG.adsenseClient || SITE_CONFIG.adsensePublisherId;
  const canRenderLiveAd =
    Boolean(client) &&
    Boolean(slotId) &&
    cookieConsent === 'accepted';

  useEffect(() => {
    if (!canRenderLiveAd || pushedRef.current) return;
    try {
      window.adsbygoogle = window.adsbygoogle || [];
      window.adsbygoogle.push({});
      pushedRef.current = true;
    } catch {
      // AdSense script may be blocked or not yet loaded
    }
  }, [canRenderLiveAd]);

  // Never render empty placeholder "Reserved Advertising Placement" boxes to visitors or reviewers.
  // Live manual ad units appear only when a real slotId is configured and cookie consent is granted.
  if (!canRenderLiveAd) {
    return null;
  }

  const heightClass = format === 'rectangle' ? 'min-h-[250px]' : 'min-h-[96px]';

  return (
    <aside
      aria-label={label}
      className={`w-full my-12 py-4 border-y border-slate-100 ${className}`}
    >
      <div className="max-w-4xl mx-auto">
        <p className="text-[11px] font-medium tracking-wide text-slate-500 mb-2 text-center">
          {label}
        </p>
        <div
          className={`w-full ${heightClass} flex items-center justify-center bg-slate-50 border border-slate-200 rounded-xl overflow-hidden`}
        >
          <ins
            className="adsbygoogle block w-full"
            style={{ display: 'block' }}
            data-ad-client={client}
            data-ad-slot={slotId}
            data-ad-format="auto"
            data-full-width-responsive="true"
          />
        </div>
      </div>
    </aside>
  );
}
