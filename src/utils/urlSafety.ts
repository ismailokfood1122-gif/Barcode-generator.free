export type SafeProtocol = 'http:' | 'https:' | 'mailto:' | 'tel:';

export interface LinkSafetyResult {
  isSafeToOpen: boolean;
  normalizedUrl: string | null;
  protocol: string | null;
  warning: string | null;
}

const SAFE_PROTOCOLS = new Set<string>(['http:', 'https:', 'mailto:', 'tel:']);

export function evaluateScannedLink(rawValue: string): LinkSafetyResult {
  const trimmed = rawValue.trim();
  if (!trimmed) {
    return { isSafeToOpen: false, normalizedUrl: null, protocol: null, warning: null };
  }

  // Block dangerous schemes explicitly
  const schemeMatch = /^([a-zA-Z][a-zA-Z0-9+.-]*):/.exec(trimmed);
  if (schemeMatch) {
    const scheme = `${schemeMatch[1].toLowerCase()}:`;
    if (!SAFE_PROTOCOLS.has(scheme)) {
      if (scheme === 'javascript:' || scheme === 'vbscript:' || scheme === 'data:' || scheme === 'file:') {
        return {
          isSafeToOpen: false,
          normalizedUrl: null,
          protocol: scheme,
          warning: `For your safety, opening "${scheme}" links directly from scanned QR codes is blocked.`,
        };
      }
      return {
        isSafeToOpen: false,
        normalizedUrl: null,
        protocol: scheme,
        warning: null,
      };
    }

    try {
      const parsed = new URL(trimmed);
      if (!SAFE_PROTOCOLS.has(parsed.protocol)) {
        return { isSafeToOpen: false, normalizedUrl: null, protocol: parsed.protocol, warning: null };
      }
      return {
        isSafeToOpen: true,
        normalizedUrl: parsed.href,
        protocol: parsed.protocol,
        warning: null,
      };
    } catch {
      return { isSafeToOpen: false, normalizedUrl: null, protocol: scheme, warning: null };
    }
  }

  // If it looks like a bare domain (e.g., example.com/path), do not auto-open without scheme unless valid
  return { isSafeToOpen: false, normalizedUrl: null, protocol: null, warning: null };
}

export function normalizeWebUrl(input: string): string {
  const trimmed = input.trim();
  if (!trimmed) return '';
  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed;
  }
  if (/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(trimmed)) {
    // Reject non-http(s) schemes for Website URL QR type
    return '';
  }
  return `https://${trimmed}`;
}

export function isValidWebUrl(input: string): boolean {
  const candidate = normalizeWebUrl(input);
  if (!candidate) return false;
  try {
    const parsed = new URL(candidate);
    return (parsed.protocol === 'http:' || parsed.protocol === 'https:') && Boolean(parsed.hostname.includes('.'));
  } catch {
    return false;
  }
}

export function detectQrPayloadType(raw: string): {
  label: string;
  description: string;
  parsedFields?: Array<{ key: string; value: string }>;
} {
  const trimmed = raw.trim();
  if (/^https?:\/\/(wa\.me|api\.whatsapp\.com)\//i.test(trimmed)) {
    return { label: 'WhatsApp Link', description: 'Opens a WhatsApp conversation link.' };
  }
  if (/^https?:\/\/(www\.)?(google\.[a-z.]+\/maps|maps\.google\.[a-z.]+|maps\.app\.goo\.gl|goo\.gl\/maps)/i.test(trimmed)) {
    return { label: 'Google Maps Location', description: 'Opens a location or directions link in Maps.' };
  }
  if (/^https?:\/\//i.test(trimmed)) {
    return { label: 'Website URL', description: 'Standard web link.' };
  }
  if (/^WIFI:/i.test(trimmed)) {
    const fields: Array<{ key: string; value: string }> = [];
    const body = trimmed.slice(5);
    const getField = (code: string) => {
      const regex = new RegExp(`(?:^|;)${code}:((?:\\\\.|[^;])*)`);
      const m = regex.exec(body);
      return m ? m[1].replace(/\\([\\;,:"])/g, '$1') : '';
    };
    const ssid = getField('S');
    const auth = getField('T') || 'nopass';
    const pass = getField('P');
    const hidden = getField('H');
    if (ssid) fields.push({ key: 'Network Name (SSID)', value: ssid });
    fields.push({ key: 'Security', value: auth === 'nopass' ? 'None (Open)' : auth });
    if (pass) fields.push({ key: 'Password', value: pass });
    if (hidden.toLowerCase() === 'true') fields.push({ key: 'Hidden Network', value: 'Yes' });
    return { label: 'Wi-Fi Network', description: 'Network connection credentials.', parsedFields: fields };
  }
  if (/^BEGIN:VCARD/i.test(trimmed)) {
    const lines = trimmed.split(/\r?\n/);
    const fields: Array<{ key: string; value: string }> = [];
    for (const line of lines) {
      if (line.startsWith('FN:')) fields.push({ key: 'Name', value: line.slice(3).trim() });
      else if (line.startsWith('ORG:')) fields.push({ key: 'Organization', value: line.slice(4).trim() });
      else if (line.startsWith('TITLE:')) fields.push({ key: 'Title', value: line.slice(6).trim() });
      else if (/^TEL/i.test(line) && line.includes(':')) fields.push({ key: 'Phone', value: line.split(':').slice(1).join(':').trim() });
      else if (/^EMAIL/i.test(line) && line.includes(':')) fields.push({ key: 'Email', value: line.split(':').slice(1).join(':').trim() });
      else if (/^URL/i.test(line) && line.includes(':')) fields.push({ key: 'Website', value: line.split(':').slice(1).join(':').trim() });
    }
    return { label: 'Contact Card (vCard)', description: 'Digital contact details.', parsedFields: fields };
  }
  if (/^mailto:/i.test(trimmed)) {
    return { label: 'Email Address', description: 'Opens a new email draft.' };
  }
  if (/^tel:/i.test(trimmed)) {
    return { label: 'Phone Number', description: 'Prompts to call the phone number.' };
  }
  return { label: 'Plain Text', description: 'Static text or message.' };
}
