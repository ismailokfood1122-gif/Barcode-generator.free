import { normalizeWebUrl } from './urlSafety';

export type QrType =
  | 'url'
  | 'text'
  | 'phone'
  | 'email'
  | 'wifi'
  | 'whatsapp'
  | 'vcard'
  | 'maps';

export interface QrFormState {
  url: string;
  text: string;
  phone: string;
  emailAddress: string;
  emailSubject: string;
  emailBody: string;
  wifiSsid: string;
  wifiPassword: string;
  wifiEncryption: 'WPA' | 'WEP' | 'nopass';
  wifiHidden: boolean;
  whatsappPhone: string;
  whatsappMessage: string;
  vcardFirstName: string;
  vcardLastName: string;
  vcardOrg: string;
  vcardTitle: string;
  vcardPhone: string;
  vcardEmail: string;
  vcardWebsite: string;
  vcardAddress: string;
  mapsMode: 'search' | 'coords' | 'link';
  mapsQuery: string;
  mapsLat: string;
  mapsLng: string;
  mapsLink: string;
}

export const INITIAL_QR_FORM_STATE: QrFormState = {
  url: 'https://example.com',
  text: '',
  phone: '',
  emailAddress: '',
  emailSubject: '',
  emailBody: '',
  wifiSsid: '',
  wifiPassword: '',
  wifiEncryption: 'WPA',
  wifiHidden: false,
  whatsappPhone: '',
  whatsappMessage: '',
  vcardFirstName: '',
  vcardLastName: '',
  vcardOrg: '',
  vcardTitle: '',
  vcardPhone: '',
  vcardEmail: '',
  vcardWebsite: '',
  vcardAddress: '',
  mapsMode: 'search',
  mapsQuery: '',
  mapsLat: '',
  mapsLng: '',
  mapsLink: '',
};

function escapeWifiField(value: string): string {
  return value.replace(/([\\;,:"])/g, '\\$1');
}

function sanitizeVCardValue(value: string): string {
  return value.replace(/\r?\n/g, ' ').trim();
}

export interface QrPayloadResult {
  payload: string;
  error: string | null;
  filenameSlug: string;
}

export function buildQrPayload(type: QrType, state: QrFormState): QrPayloadResult {
  switch (type) {
    case 'url': {
      if (!state.url.trim()) {
        return { payload: '', error: 'Enter a website URL to generate a QR code.', filenameSlug: 'url' };
      }
      const normalized = normalizeWebUrl(state.url);
      if (!normalized) {
        return {
          payload: '',
          error: 'Only valid http:// or https:// website addresses are supported.',
          filenameSlug: 'url',
        };
      }
      try {
        const parsed = new URL(normalized);
        if (!parsed.hostname.includes('.')) {
          return {
            payload: '',
            error: 'Please enter a full domain name such as https://example.com.',
            filenameSlug: 'url',
          };
        }
        return { payload: parsed.href, error: null, filenameSlug: 'website-url' };
      } catch {
        return { payload: '', error: 'Please enter a valid website URL.', filenameSlug: 'url' };
      }
    }

    case 'text': {
      const value = state.text.trim();
      if (!value) {
        return { payload: '', error: 'Enter text or a message to encode.', filenameSlug: 'text' };
      }
      return { payload: value, error: null, filenameSlug: 'text-message' };
    }

    case 'phone': {
      const cleaned = state.phone.replace(/[^\d+]/g, '');
      if (!cleaned || cleaned.replace(/\D/g, '').length < 3) {
        return { payload: '', error: 'Enter a valid phone number (include country code if international).', filenameSlug: 'phone' };
      }
      return { payload: `tel:${cleaned}`, error: null, filenameSlug: 'phone-number' };
    }

    case 'email': {
      const address = state.emailAddress.trim();
      if (!address || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address)) {
        return { payload: '', error: 'Enter a valid email address.', filenameSlug: 'email' };
      }
      const params = new URLSearchParams();
      if (state.emailSubject.trim()) params.set('subject', state.emailSubject.trim());
      if (state.emailBody.trim()) params.set('body', state.emailBody.trim());
      const query = params.toString().replace(/\+/g, '%20');
      return {
        payload: query ? `mailto:${address}?${query}` : `mailto:${address}`,
        error: null,
        filenameSlug: 'email',
      };
    }

    case 'wifi': {
      const ssid = state.wifiSsid.trim();
      if (!ssid) {
        return { payload: '', error: 'Enter the Wi-Fi network name (SSID).', filenameSlug: 'wifi' };
      }
      if (state.wifiEncryption !== 'nopass' && !state.wifiPassword) {
        return { payload: '', error: 'Enter the Wi-Fi password, or select "No Password".', filenameSlug: 'wifi' };
      }
      const parts = [
        `T:${state.wifiEncryption}`,
        `S:${escapeWifiField(ssid)}`,
      ];
      if (state.wifiEncryption !== 'nopass') {
        parts.push(`P:${escapeWifiField(state.wifiPassword)}`);
      }
      if (state.wifiHidden) {
        parts.push('H:true');
      }
      return {
        payload: `WIFI:${parts.join(';')};;`,
        error: null,
        filenameSlug: 'wifi-network',
      };
    }

    case 'whatsapp': {
      const digits = state.whatsappPhone.replace(/\D/g, '');
      if (!digits || digits.length < 7) {
        return {
          payload: '',
          error: 'Enter a WhatsApp phone number including country code (digits only, e.g., 15551234567).',
          filenameSlug: 'whatsapp',
        };
      }
      const msg = state.whatsappMessage.trim();
      const url = msg
        ? `https://wa.me/${digits}?text=${encodeURIComponent(msg)}`
        : `https://wa.me/${digits}`;
      return { payload: url, error: null, filenameSlug: 'whatsapp' };
    }

    case 'vcard': {
      const first = sanitizeVCardValue(state.vcardFirstName);
      const last = sanitizeVCardValue(state.vcardLastName);
      const fullName = [first, last].filter(Boolean).join(' ');
      if (!fullName && !state.vcardOrg.trim()) {
        return {
          payload: '',
          error: 'Enter at least a first name, last name, or organization for the contact card.',
          filenameSlug: 'vcard',
        };
      }
      const lines = [
        'BEGIN:VCARD',
        'VERSION:3.0',
        `N:${last};${first};;;`,
        `FN:${fullName || sanitizeVCardValue(state.vcardOrg)}`,
      ];
      if (state.vcardOrg.trim()) lines.push(`ORG:${sanitizeVCardValue(state.vcardOrg)}`);
      if (state.vcardTitle.trim()) lines.push(`TITLE:${sanitizeVCardValue(state.vcardTitle)}`);
      if (state.vcardPhone.trim()) lines.push(`TEL;TYPE=CELL:${sanitizeVCardValue(state.vcardPhone)}`);
      if (state.vcardEmail.trim()) lines.push(`EMAIL:${sanitizeVCardValue(state.vcardEmail)}`);
      if (state.vcardWebsite.trim()) {
        const normalizedSite = normalizeWebUrl(state.vcardWebsite);
        if (normalizedSite) lines.push(`URL:${normalizedSite}`);
      }
      if (state.vcardAddress.trim()) {
        lines.push(`ADR;TYPE=WORK:;;${sanitizeVCardValue(state.vcardAddress)};;;;`);
      }
      lines.push('END:VCARD');
      return { payload: lines.join('\n'), error: null, filenameSlug: 'contact-vcard' };
    }

    case 'maps': {
      if (state.mapsMode === 'search') {
        const query = state.mapsQuery.trim();
        if (!query) {
          return { payload: '', error: 'Enter a place name or street address.', filenameSlug: 'google-maps' };
        }
        return {
          payload: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`,
          error: null,
          filenameSlug: 'google-maps',
        };
      }
      if (state.mapsMode === 'coords') {
        const lat = Number.parseFloat(state.mapsLat);
        const lng = Number.parseFloat(state.mapsLng);
        if (
          Number.isNaN(lat) ||
          Number.isNaN(lng) ||
          lat < -90 ||
          lat > 90 ||
          lng < -180 ||
          lng > 180
        ) {
          return {
            payload: '',
            error: 'Enter valid latitude (-90 to 90) and longitude (-180 to 180).',
            filenameSlug: 'google-maps',
          };
        }
        return {
          payload: `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`,
          error: null,
          filenameSlug: 'google-maps',
        };
      }
      const rawLink = state.mapsLink.trim();
      if (!rawLink) {
        return { payload: '', error: 'Paste a Google Maps link.', filenameSlug: 'google-maps' };
      }
      const normalized = normalizeWebUrl(rawLink);
      if (!normalized) {
        return { payload: '', error: 'Enter a valid http:// or https:// Google Maps link.', filenameSlug: 'google-maps' };
      }
      return { payload: normalized, error: null, filenameSlug: 'google-maps' };
    }
  }
}

function hexToRgb(hex: string): [number, number, number] | null {
  const cleaned = hex.replace('#', '').trim();
  if (!/^[0-9a-fA-F]{6}$/.test(cleaned)) return null;
  return [
    Number.parseInt(cleaned.slice(0, 2), 16),
    Number.parseInt(cleaned.slice(2, 4), 16),
    Number.parseInt(cleaned.slice(4, 6), 16),
  ];
}

function relativeLuminance([r, g, b]: [number, number, number]): number {
  const transform = (v: number) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * transform(r) + 0.7152 * transform(g) + 0.0722 * transform(b);
}

export function getContrastRatio(hexA: string, hexB: string): number {
  const rgbA = hexToRgb(hexA);
  const rgbB = hexToRgb(hexB);
  if (!rgbA || !rgbB) return 1;
  const lumA = relativeLuminance(rgbA);
  const lumB = relativeLuminance(rgbB);
  const lighter = Math.max(lumA, lumB);
  const darker = Math.min(lumA, lumB);
  return (lighter + 0.05) / (darker + 0.05);
}
