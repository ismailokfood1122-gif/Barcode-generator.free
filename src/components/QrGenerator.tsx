import { useState, useEffect, useRef, useMemo, type ChangeEvent } from 'react';
import {
  Globe,
  Type,
  Phone,
  Mail,
  Wifi,
  MessageCircle,
  Contact,
  MapPin,
  Download,
  Copy,
  Check,
  Upload,
  Trash2,
  RotateCcw,
  AlertTriangle,
} from 'lucide-react';
import {
  buildQrPayload,
  getContrastRatio,
  INITIAL_QR_FORM_STATE,
  type QrFormState,
  type QrType,
} from '../utils/qrPayloads';
import {
  downloadQrFile,
  renderQrToCanvas,
  type ErrorCorrectionLevel,
} from '../utils/qrExport';

const QR_TYPES: Array<{ id: QrType; label: string; icon: typeof Globe }> = [
  { id: 'url', label: 'Website URL', icon: Globe },
  { id: 'text', label: 'Text', icon: Type },
  { id: 'phone', label: 'Phone', icon: Phone },
  { id: 'email', label: 'Email', icon: Mail },
  { id: 'wifi', label: 'Wi-Fi', icon: Wifi },
  { id: 'whatsapp', label: 'WhatsApp', icon: MessageCircle },
  { id: 'vcard', label: 'Contact Card', icon: Contact },
  { id: 'maps', label: 'Google Maps', icon: MapPin },
];

const COLOR_PRESETS = [
  { name: 'Classic Black', fg: '#0F172A', bg: '#FFFFFF' },
  { name: 'Royal Blue', fg: '#1D4ED8', bg: '#FFFFFF' },
  { name: 'Deep Navy', fg: '#0C2D57', bg: '#FFFFFF' },
  { name: 'Slate Blue', fg: '#1E3A5F', bg: '#F8FAFC' },
  { name: 'Midnight', fg: '#0F172A', bg: '#EFF6FF' },
];

const SIZE_OPTIONS = [256, 512, 1024, 2048];

const inputClass =
  'w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100 transition-colors';
const labelClass = 'block text-sm font-medium text-slate-800 mb-1.5';

export function QrGenerator() {
  const [qrType, setQrType] = useState<QrType>('url');
  const [formState, setFormState] = useState<QrFormState>(INITIAL_QR_FORM_STATE);
  const [fgColor, setFgColor] = useState('#0F172A');
  const [bgColor, setBgColor] = useState('#FFFFFF');
  const [size, setSize] = useState(512);
  const [margin, setMargin] = useState(2);
  const [errorCorrection, setErrorCorrection] = useState<ErrorCorrectionLevel>('M');
  const [logoDataUrl, setLogoDataUrl] = useState<string | null>(null);
  const [logoName, setLogoName] = useState<string | null>(null);
  const [logoSizePercent, setLogoSizePercent] = useState(22);
  const [logoError, setLogoError] = useState<string | null>(null);
  const [renderError, setRenderError] = useState<string | null>(null);
  const [downloading, setDownloading] = useState<'png' | 'jpg' | 'svg' | null>(null);
  const [downloadNotice, setDownloadNotice] = useState<string | null>(null);
  const [copiedPayload, setCopiedPayload] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const { payload, error: payloadError, filenameSlug } = useMemo(
    () => buildQrPayload(qrType, formState),
    [qrType, formState]
  );

  const contrastRatio = useMemo(
    () => getContrastRatio(fgColor, bgColor),
    [fgColor, bgColor]
  );
  const isLowContrast = contrastRatio < 3;

  const updateField = <K extends keyof QrFormState>(key: K, value: QrFormState[K]) => {
    setFormState((prev) => ({ ...prev, [key]: value }));
    setDownloadNotice(null);
  };

  // Re-render live preview canvas whenever inputs or styles change
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !payload || payloadError) return;

    let cancelled = false;
    setRenderError(null);

    renderQrToCanvas(canvas, {
      payload,
      size: 512,
      fgColor,
      bgColor,
      margin,
      errorCorrectionLevel: errorCorrection,
      logoDataUrl,
      logoSizePercent,
    }).catch(() => {
      if (!cancelled) {
        setRenderError('Could not render QR code with the current content. Try shortening the text.');
      }
    });

    return () => {
      cancelled = true;
    };
  }, [payload, payloadError, fgColor, bgColor, margin, errorCorrection, logoDataUrl, logoSizePercent]);

  const handleLogoUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    setLogoError(null);
    if (!file) return;

    const allowed = ['image/png', 'image/jpeg', 'image/webp', 'image/svg+xml'];
    if (!allowed.includes(file.type)) {
      setLogoError('Please upload a PNG, JPG, WebP, or SVG image file.');
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      setLogoError('Logo image must be smaller than 2 MB.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : null;
      if (!result) {
        setLogoError('Could not read the selected logo file.');
        return;
      }
      setLogoDataUrl(result);
      setLogoName(file.name);
      setErrorCorrection('H');
    };
    reader.onerror = () => {
      setLogoError('Failed to read logo image. Please try another file.');
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveLogo = () => {
    setLogoDataUrl(null);
    setLogoName(null);
    setLogoError(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleDownload = async (format: 'png' | 'jpg' | 'svg') => {
    if (!payload || payloadError) return;
    setDownloading(format);
    setDownloadNotice(null);
    try {
      await downloadQrFile(
        format,
        {
          payload,
          size,
          fgColor,
          bgColor,
          margin,
          errorCorrectionLevel: errorCorrection,
          logoDataUrl,
          logoSizePercent,
        },
        filenameSlug
      );
      setDownloadNotice(`Downloaded ${format.toUpperCase()} (${size}×${size}px).`);
    } catch {
      setRenderError(`Failed to generate the ${format.toUpperCase()} download. Please try again.`);
    } finally {
      setDownloading(null);
    }
  };

  const handleCopyPayload = async () => {
    if (!payload) return;
    try {
      await navigator.clipboard.writeText(payload);
      setCopiedPayload(true);
      setTimeout(() => setCopiedPayload(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleReset = () => {
    setFormState(INITIAL_QR_FORM_STATE);
    setFgColor('#0F172A');
    setBgColor('#FFFFFF');
    setSize(512);
    setMargin(2);
    setErrorCorrection('M');
    handleRemoveLogo();
    setDownloadNotice(null);
    setRenderError(null);
  };

  return (
    <section
      id="generator"
      aria-labelledby="generator-heading"
      className="max-w-6xl mx-auto px-4 sm:px-6"
    >
      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
        {/* QR Type Selector Bar */}
        <div className="border-b border-slate-200 bg-slate-50 px-3 sm:px-5 py-3">
          <h2 id="generator-heading" className="sr-only">
            QR Code Generator Workspace
          </h2>
          <div
            role="tablist"
            aria-label="QR Code Content Type"
            className="grid grid-cols-2 min-[420px]:grid-cols-4 lg:flex lg:items-center gap-1.5 pb-0.5"
          >
            {QR_TYPES.map(({ id, label, icon: Icon }) => {
              const active = qrType === id;
              return (
                <button
                  key={id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => {
                    setQrType(id);
                    setDownloadNotice(null);
                  }}
                  className={`inline-flex min-h-[44px] items-center justify-center lg:justify-start gap-2 px-3.5 py-2 text-sm font-medium rounded-lg whitespace-nowrap shrink-0 transition-colors ${
                    active
                      ? 'bg-blue-700 text-white'
                      : 'text-slate-700 hover:bg-slate-200/70 hover:text-slate-900'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Two-column Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left: Data & Customization Inputs */}
          <div className="lg:col-span-7 p-5 sm:p-7 space-y-7 border-b lg:border-b-0 lg:border-r border-slate-200">
            {/* Step 1: Content Fields */}
            <div>
              <div className="flex items-center justify-between gap-4 mb-4">
                <h3 className="text-base font-semibold text-slate-900">
                  1. Enter your content
                </h3>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-blue-700 transition-colors whitespace-nowrap"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Reset</span>
                </button>
              </div>

              {qrType === 'url' && (
                <div>
                  <label htmlFor="qr-url" className={labelClass}>
                    Website URL
                  </label>
                  <input
                    id="qr-url"
                    type="url"
                    value={formState.url}
                    onChange={(e) => updateField('url', e.target.value)}
                    placeholder="https://example.com"
                    className={inputClass}
                    autoComplete="url"
                  />
                  <p className="mt-1.5 text-xs text-slate-500">
                    Include https:// for direct web links. Scans open the address immediately in the user&apos;s browser.
                  </p>
                </div>
              )}

              {qrType === 'text' && (
                <div>
                  <label htmlFor="qr-text" className={labelClass}>
                    Text or Message
                  </label>
                  <textarea
                    id="qr-text"
                    rows={4}
                    value={formState.text}
                    onChange={(e) => updateField('text', e.target.value)}
                    placeholder="Enter any message, note, coupon code, or instruction..."
                    className={inputClass}
                  />
                  <p className="mt-1.5 text-xs text-slate-500 tabular-nums">
                    {formState.text.length} characters. Shorter messages produce cleaner, easier-to-scan codes.
                  </p>
                </div>
              )}

              {qrType === 'phone' && (
                <div>
                  <label htmlFor="qr-phone" className={labelClass}>
                    Phone Number
                  </label>
                  <input
                    id="qr-phone"
                    type="tel"
                    value={formState.phone}
                    onChange={(e) => updateField('phone', e.target.value)}
                    placeholder="+1 555 123 4567"
                    className={inputClass}
                    autoComplete="tel"
                  />
                  <p className="mt-1.5 text-xs text-slate-500">
                    Include the country code (for example +1, +44, or +92) so international visitors can dial reliably.
                  </p>
                </div>
              )}

              {qrType === 'email' && (
                <div className="space-y-4">
                  <div>
                    <label htmlFor="qr-email" className={labelClass}>
                      Recipient Email Address
                    </label>
                    <input
                      id="qr-email"
                      type="email"
                      value={formState.emailAddress}
                      onChange={(e) => updateField('emailAddress', e.target.value)}
                      placeholder="hello@example.com"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="qr-email-subject" className={labelClass}>
                      Subject (Optional)
                    </label>
                    <input
                      id="qr-email-subject"
                      type="text"
                      value={formState.emailSubject}
                      onChange={(e) => updateField('emailSubject', e.target.value)}
                      placeholder="Inquiry from printed brochure"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="qr-email-body" className={labelClass}>
                      Message Body (Optional)
                    </label>
                    <textarea
                      id="qr-email-body"
                      rows={3}
                      value={formState.emailBody}
                      onChange={(e) => updateField('emailBody', e.target.value)}
                      placeholder="Hello, I would like more information..."
                      className={inputClass}
                    />
                  </div>
                </div>
              )}

              {qrType === 'wifi' && (
                <div className="space-y-4">
                  <div>
                    <label htmlFor="qr-wifi-ssid" className={labelClass}>
                      Network Name (SSID)
                    </label>
                    <input
                      id="qr-wifi-ssid"
                      type="text"
                      value={formState.wifiSsid}
                      onChange={(e) => updateField('wifiSsid', e.target.value)}
                      placeholder="Office Guest Wi-Fi"
                      className={inputClass}
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="qr-wifi-enc" className={labelClass}>
                        Security Type
                      </label>
                      <select
                        id="qr-wifi-enc"
                        value={formState.wifiEncryption}
                        onChange={(e) =>
                          updateField('wifiEncryption', e.target.value as QrFormState['wifiEncryption'])
                        }
                        className={inputClass}
                      >
                        <option value="WPA">WPA / WPA2 / WPA3</option>
                        <option value="WEP">WEP (Legacy)</option>
                        <option value="nopass">No Password (Open)</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="qr-wifi-pass" className={labelClass}>
                        Password
                      </label>
                      <input
                        id="qr-wifi-pass"
                        type="text"
                        value={formState.wifiPassword}
                        disabled={formState.wifiEncryption === 'nopass'}
                        onChange={(e) => updateField('wifiPassword', e.target.value)}
                        placeholder={
                          formState.wifiEncryption === 'nopass' ? 'Not required' : 'Enter network password'
                        }
                        className={`${inputClass} disabled:bg-slate-100 disabled:text-slate-400`}
                      />
                    </div>
                  </div>
                  <label className="inline-flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formState.wifiHidden}
                      onChange={(e) => updateField('wifiHidden', e.target.checked)}
                      className="w-4 h-4 rounded border-slate-300 text-blue-700 focus:ring-blue-600"
                    />
                    <span>This is a hidden Wi-Fi network</span>
                  </label>
                  <p className="text-xs text-slate-500">
                    Your Wi-Fi password is encoded locally in your browser and never sent to any server.
                  </p>
                </div>
              )}

              {qrType === 'whatsapp' && (
                <div className="space-y-4">
                  <div>
                    <label htmlFor="qr-wa-phone" className={labelClass}>
                      WhatsApp Phone Number
                    </label>
                    <input
                      id="qr-wa-phone"
                      type="tel"
                      value={formState.whatsappPhone}
                      onChange={(e) => updateField('whatsappPhone', e.target.value)}
                      placeholder="15551234567"
                      className={inputClass}
                    />
                    <p className="mt-1 text-xs text-slate-500">
                      Include country code without spaces or dashes (e.g., 15551234567 or 447700900123).
                    </p>
                  </div>
                  <div>
                    <label htmlFor="qr-wa-msg" className={labelClass}>
                      Pre-filled Message (Optional)
                    </label>
                    <textarea
                      id="qr-wa-msg"
                      rows={3}
                      value={formState.whatsappMessage}
                      onChange={(e) => updateField('whatsappMessage', e.target.value)}
                      placeholder="Hi! I scanned your QR code and have a question."
                      className={inputClass}
                    />
                  </div>
                </div>
              )}

              {qrType === 'vcard' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="qr-vc-first" className={labelClass}>
                        First Name
                      </label>
                      <input
                        id="qr-vc-first"
                        type="text"
                        value={formState.vcardFirstName}
                        onChange={(e) => updateField('vcardFirstName', e.target.value)}
                        placeholder="Amina"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor="qr-vc-last" className={labelClass}>
                        Last Name
                      </label>
                      <input
                        id="qr-vc-last"
                        type="text"
                        value={formState.vcardLastName}
                        onChange={(e) => updateField('vcardLastName', e.target.value)}
                        placeholder="Patel"
                        className={inputClass}
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="qr-vc-org" className={labelClass}>
                        Company / Organization
                      </label>
                      <input
                        id="qr-vc-org"
                        type="text"
                        value={formState.vcardOrg}
                        onChange={(e) => updateField('vcardOrg', e.target.value)}
                        placeholder="Northbridge Studio"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor="qr-vc-title" className={labelClass}>
                        Job Title
                      </label>
                      <input
                        id="qr-vc-title"
                        type="text"
                        value={formState.vcardTitle}
                        onChange={(e) => updateField('vcardTitle', e.target.value)}
                        placeholder="Operations Manager"
                        className={inputClass}
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="qr-vc-phone" className={labelClass}>
                        Phone Number
                      </label>
                      <input
                        id="qr-vc-phone"
                        type="tel"
                        value={formState.vcardPhone}
                        onChange={(e) => updateField('vcardPhone', e.target.value)}
                        placeholder="+1 555 019 2834"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor="qr-vc-email" className={labelClass}>
                        Email Address
                      </label>
                      <input
                        id="qr-vc-email"
                        type="email"
                        value={formState.vcardEmail}
                        onChange={(e) => updateField('vcardEmail', e.target.value)}
                        placeholder="amina@example.com"
                        className={inputClass}
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="qr-vc-web" className={labelClass}>
                        Website
                      </label>
                      <input
                        id="qr-vc-web"
                        type="url"
                        value={formState.vcardWebsite}
                        onChange={(e) => updateField('vcardWebsite', e.target.value)}
                        placeholder="https://example.com"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor="qr-vc-addr" className={labelClass}>
                        Address
                      </label>
                      <input
                        id="qr-vc-addr"
                        type="text"
                        value={formState.vcardAddress}
                        onChange={(e) => updateField('vcardAddress', e.target.value)}
                        placeholder="120 Market St, Suite 400"
                        className={inputClass}
                      />
                    </div>
                  </div>
                </div>
              )}

              {qrType === 'maps' && (
                <div className="space-y-4">
                  <div className="inline-flex p-1 bg-slate-100 rounded-lg gap-1">
                    {[
                      { id: 'search', label: 'Place / Address' },
                      { id: 'coords', label: 'Coordinates' },
                      { id: 'link', label: 'Paste Link' },
                    ].map((mode) => (
                      <button
                        key={mode.id}
                        type="button"
                        onClick={() => updateField('mapsMode', mode.id as QrFormState['mapsMode'])}
                        className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                          formState.mapsMode === mode.id
                            ? 'bg-white text-slate-900 shadow-xs'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        {mode.label}
                      </button>
                    ))}
                  </div>

                  {formState.mapsMode === 'search' && (
                    <div>
                      <label htmlFor="qr-maps-query" className={labelClass}>
                        Place Name or Address
                      </label>
                      <input
                        id="qr-maps-query"
                        type="text"
                        value={formState.mapsQuery}
                        onChange={(e) => updateField('mapsQuery', e.target.value)}
                        placeholder="Central Library, 400 Main Street"
                        className={inputClass}
                      />
                    </div>
                  )}

                  {formState.mapsMode === 'coords' && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="qr-maps-lat" className={labelClass}>
                          Latitude
                        </label>
                        <input
                          id="qr-maps-lat"
                          type="number"
                          step="any"
                          value={formState.mapsLat}
                          onChange={(e) => updateField('mapsLat', e.target.value)}
                          placeholder="40.7128"
                          className={`${inputClass} tabular-nums`}
                        />
                      </div>
                      <div>
                        <label htmlFor="qr-maps-lng" className={labelClass}>
                          Longitude
                        </label>
                        <input
                          id="qr-maps-lng"
                          type="number"
                          step="any"
                          value={formState.mapsLng}
                          onChange={(e) => updateField('mapsLng', e.target.value)}
                          placeholder="-74.0060"
                          className={`${inputClass} tabular-nums`}
                        />
                      </div>
                    </div>
                  )}

                  {formState.mapsMode === 'link' && (
                    <div>
                      <label htmlFor="qr-maps-link" className={labelClass}>
                        Google Maps URL
                      </label>
                      <input
                        id="qr-maps-link"
                        type="url"
                        value={formState.mapsLink}
                        onChange={(e) => updateField('mapsLink', e.target.value)}
                        placeholder="https://maps.google.com/?q=..."
                        className={inputClass}
                      />
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Step 2: Visual Customization */}
            <div className="pt-6 border-t border-slate-200 space-y-5">
              <h3 className="text-base font-semibold text-slate-900">
                2. Customize appearance
              </h3>

              {/* Colors */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="qr-fg-color" className={labelClass}>
                    QR Code Color
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      id="qr-fg-color"
                      type="color"
                      value={fgColor}
                      onChange={(e) => setFgColor(e.target.value)}
                      className="w-11 h-10 p-1 bg-white border border-slate-300 rounded-lg cursor-pointer shrink-0"
                    />
                    <input
                      type="text"
                      aria-label="QR Code Color Hex"
                      value={fgColor}
                      onChange={(e) => {
                        const v = e.target.value;
                        if (/^#[0-9a-fA-F]{0,6}$/.test(v)) setFgColor(v);
                      }}
                      className={`${inputClass} font-mono uppercase`}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="qr-bg-color" className={labelClass}>
                    Background Color
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      id="qr-bg-color"
                      type="color"
                      value={bgColor}
                      onChange={(e) => setBgColor(e.target.value)}
                      className="w-11 h-10 p-1 bg-white border border-slate-300 rounded-lg cursor-pointer shrink-0"
                    />
                    <input
                      type="text"
                      aria-label="Background Color Hex"
                      value={bgColor}
                      onChange={(e) => {
                        const v = e.target.value;
                        if (/^#[0-9a-fA-F]{0,6}$/.test(v)) setBgColor(v);
                      }}
                      className={`${inputClass} font-mono uppercase`}
                    />
                  </div>
                </div>
              </div>

              {/* Color presets */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs text-slate-500 mr-1">Presets:</span>
                {COLOR_PRESETS.map((preset) => (
                  <button
                    key={preset.name}
                    type="button"
                    onClick={() => {
                      setFgColor(preset.fg);
                      setBgColor(preset.bg);
                    }}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-slate-700 bg-slate-50 border border-slate-200 hover:border-blue-400 rounded-md transition-colors"
                  >
                    <span
                      className="w-3 h-3 rounded-xs border border-slate-300 shrink-0"
                      style={{ backgroundColor: preset.fg }}
                      aria-hidden="true"
                    />
                    <span>{preset.name}</span>
                  </button>
                ))}
              </div>

              {isLowContrast && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 p-3 bg-amber-50 border border-amber-200 rounded-lg text-xs text-amber-900"
                >
                  <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    Low contrast detected ({contrastRatio.toFixed(1)}:1). Some phone cameras may struggle to scan this code. Use a darker foreground and lighter background for best reliability.
                  </span>
                </div>
              )}

              {/* Size, Quiet Zone & Error Correction */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label htmlFor="qr-size" className={labelClass}>
                    Export Size
                  </label>
                  <select
                    id="qr-size"
                    value={size}
                    onChange={(e) => setSize(Number(e.target.value))}
                    className={`${inputClass} tabular-nums`}
                  >
                    {SIZE_OPTIONS.map((px) => (
                      <option key={px} value={px}>
                        {px} × {px} px
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="qr-margin" className={labelClass}>
                    Border Margin
                  </label>
                  <select
                    id="qr-margin"
                    value={margin}
                    onChange={(e) => setMargin(Number(e.target.value))}
                    className={inputClass}
                  >
                    <option value={1}>Narrow (1)</option>
                    <option value={2}>Standard (2)</option>
                    <option value={4}>Wide (4)</option>
                    <option value={6}>Extra Wide (6)</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="qr-ecl" className={labelClass}>
                    Error Correction
                  </label>
                  <select
                    id="qr-ecl"
                    value={logoDataUrl ? 'H' : errorCorrection}
                    disabled={Boolean(logoDataUrl)}
                    onChange={(e) => setErrorCorrection(e.target.value as ErrorCorrectionLevel)}
                    className={`${inputClass} disabled:bg-slate-100 disabled:text-slate-500`}
                  >
                    <option value="L">Low (7%)</option>
                    <option value="M">Medium (15%)</option>
                    <option value="Q">Quartile (25%)</option>
                    <option value="H">High (30%)</option>
                  </select>
                </div>
              </div>

              {/* Center Logo Upload */}
              <div className="pt-2">
                <span className={labelClass}>Center Logo (Optional)</span>
                <div className="flex flex-wrap items-center gap-3">
                  <input
                    ref={fileInputRef}
                    id="qr-logo-upload"
                    type="file"
                    accept="image/png,image/jpeg,image/webp,image/svg+xml"
                    onChange={handleLogoUpload}
                    className="sr-only"
                  />
                  <label
                    htmlFor="qr-logo-upload"
                    className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-800 bg-white border border-slate-300 hover:border-blue-600 hover:text-blue-700 rounded-lg cursor-pointer transition-colors"
                  >
                    <Upload className="w-4 h-4" aria-hidden="true" />
                    <span>{logoDataUrl ? 'Change Logo' : 'Upload Logo'}</span>
                  </label>

                  {logoDataUrl && (
                    <button
                      type="button"
                      onClick={handleRemoveLogo}
                      className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-red-700 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-4 h-4" aria-hidden="true" />
                      <span>Remove</span>
                    </button>
                  )}

                  <span className="text-xs text-slate-500">
                    {logoName ? `${logoName} · Error correction set to High (30%)` : 'PNG, JPG, WebP, or SVG (max 2 MB)'}
                  </span>
                </div>

                {logoError && (
                  <p role="alert" className="mt-2 text-xs text-red-700">
                    {logoError}
                  </p>
                )}

                {logoDataUrl && (
                  <div className="mt-3 max-w-xs">
                    <label
                      htmlFor="qr-logo-size"
                      className="flex items-center justify-between text-xs text-slate-600 mb-1"
                    >
                      <span>Logo Size</span>
                      <span className="tabular-nums font-medium">{logoSizePercent}%</span>
                    </label>
                    <input
                      id="qr-logo-size"
                      type="range"
                      min={14}
                      max={26}
                      value={logoSizePercent}
                      onChange={(e) => setLogoSizePercent(Number(e.target.value))}
                      className="w-full accent-blue-700"
                    />
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right: Live Preview & Download Actions */}
          <div className="lg:col-span-5 p-5 sm:p-7 bg-slate-50/70 flex flex-col justify-between gap-6">
            <div>
              <h3 className="text-base font-semibold text-slate-900 mb-4">
                3. Preview &amp; download
              </h3>

              {/* Preview Frame */}
              <div className="bg-white border border-slate-200 rounded-xl p-6 flex items-center justify-center min-h-[296px]">
                {payload && !payloadError && !renderError ? (
                  <canvas
                    ref={canvasRef}
                    aria-label="Live QR code preview"
                    className="w-full max-w-[260px] h-auto rounded-md"
                  />
                ) : (
                  <div className="text-center max-w-[240px]">
                    <p className="text-sm font-medium text-slate-700">
                      Preview waiting for valid input
                    </p>
                    <p className="mt-1.5 text-xs text-slate-500 leading-relaxed">
                      {renderError || payloadError}
                    </p>
                  </div>
                )}
              </div>

              {/* Encoded Payload Summary */}
              {payload && !payloadError && (
                <div className="mt-4">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-medium text-slate-600">Encoded data</span>
                    <button
                      type="button"
                      onClick={handleCopyPayload}
                      className="inline-flex items-center gap-1 text-xs font-medium text-blue-700 hover:text-blue-900 transition-colors"
                    >
                      {copiedPayload ? (
                        <>
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Copy text</span>
                        </>
                      )}
                    </button>
                  </div>
                  <pre className="p-2.5 bg-white border border-slate-200 rounded-lg text-[11px] font-mono text-slate-700 whitespace-pre-wrap break-all max-h-24 overflow-y-auto">
                    {payload}
                  </pre>
                </div>
              )}
            </div>

            {/* Download Buttons */}
            <div className="space-y-3">
              <div className="grid grid-cols-3 gap-2.5">
                {(['png', 'jpg', 'svg'] as const).map((fmt) => (
                  <button
                    key={fmt}
                    type="button"
                    disabled={!payload || Boolean(payloadError) || Boolean(downloading)}
                    onClick={() => handleDownload(fmt)}
                    className={`inline-flex items-center justify-center gap-1.5 py-2.5 px-3 text-sm font-medium rounded-lg transition-colors whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed ${
                      fmt === 'png'
                        ? 'bg-blue-700 text-white hover:bg-blue-800'
                        : 'bg-white text-slate-800 border border-slate-300 hover:border-blue-600 hover:text-blue-700'
                    }`}
                  >
                    <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{downloading === fmt ? '...' : fmt.toUpperCase()}</span>
                  </button>
                ))}
              </div>

              {downloadNotice && (
                <p role="status" className="text-xs font-medium text-emerald-700 text-center">
                  {downloadNotice}
                </p>
              )}

              <p className="text-xs text-slate-500 text-center tabular-nums">
                Ready at {size} × {size} px · Static QR code · Always test before printing
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
