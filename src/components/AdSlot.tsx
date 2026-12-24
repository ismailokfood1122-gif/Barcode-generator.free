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
  const canRenderLiveAd =
    Boolean(SITE_CONFIG.adsenseClient) &&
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

  const heightClass = format === 'rectangle' ? 'min-h-[250px]' : 'min-h-[96px]';

  return (
    <aside
      aria-label={label}
      className={`w-full my-10 ${className}`}
    >
      <div className="max-w-4xl mx-auto">
        <p className="text-[11px] font-medium tracking-wide text-slate-500 mb-1.5 text-center">
          {label}
        </p>
        {canRenderLiveAd ? (
          <div className={`w-full ${heightClass} flex items-center justify-center bg-slate-50 border border-slate-200 rounded-xl overflow-hidden`}>
            <ins
              className="adsbygoogle block w-full"
              style={{ display: 'block' }}
              data-ad-client={SITE_CONFIG.adsenseClient}
              data-ad-slot={slotId}
              data-ad-format="auto"
              data-full-width-responsive="true"
            />
          </div>
        ) : (
          <div
            className={`w-full ${heightClass} px-6 py-4 flex flex-col items-center justify-center bg-slate-50 border border-dashed border-slate-300 rounded-xl text-center`}
          >
            <p className="text-xs font-medium text-slate-600">
              Reserved Advertising Placement
            </p>
            <p className="mt-1 text-xs text-slate-500 max-w-md">
              Separated from all QR generator controls and download buttons. Configure your publisher ID and slot ID after ad network approval.
            </p>
          </div>
        )}
      </div>
    </aside>
  );
}
