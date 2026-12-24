import QRCode from 'qrcode';

export type ErrorCorrectionLevel = 'L' | 'M' | 'Q' | 'H';

export interface QrRenderOptions {
  payload: string;
  size: number;
  fgColor: string;
  bgColor: string;
  margin: number;
  errorCorrectionLevel: ErrorCorrectionLevel;
  logoDataUrl: string | null;
  logoSizePercent: number;
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Could not load logo image.'));
    img.src = src;
  });
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number
) {
  const r = Math.min(radius, width / 2, height / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + width, y, x + width, y + height, r);
  ctx.arcTo(x + width, y + height, x, y + height, r);
  ctx.arcTo(x, y + height, x, y, r);
  ctx.arcTo(x, y, x + width, y, r);
  ctx.closePath();
}

export async function renderQrToCanvas(
  canvas: HTMLCanvasElement,
  options: QrRenderOptions
): Promise<void> {
  const effectiveEcl: ErrorCorrectionLevel = options.logoDataUrl
    ? 'H'
    : options.errorCorrectionLevel;

  canvas.width = options.size;
  canvas.height = options.size;

  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D context is unavailable.');

  ctx.fillStyle = options.bgColor;
  ctx.fillRect(0, 0, options.size, options.size);

  await QRCode.toCanvas(canvas, options.payload, {
    width: options.size,
    margin: options.margin,
    errorCorrectionLevel: effectiveEcl,
    color: {
      dark: options.fgColor,
      light: options.bgColor,
    },
  });

  if (options.logoDataUrl) {
    const logoImg = await loadImage(options.logoDataUrl);
    const ratio = Math.min(Math.max(options.logoSizePercent, 14), 26) / 100;
    const logoBoxSize = Math.round(options.size * ratio);
    const padding = Math.max(4, Math.round(logoBoxSize * 0.14));
    const frameSize = logoBoxSize + padding * 2;
    const frameX = Math.round((options.size - frameSize) / 2);
    const frameY = Math.round((options.size - frameSize) / 2);

    ctx.save();
    drawRoundedRect(ctx, frameX, frameY, frameSize, frameSize, Math.round(frameSize * 0.16));
    ctx.fillStyle = options.bgColor;
    ctx.fill();
    ctx.strokeStyle = 'rgba(15, 23, 42, 0.08)';
    ctx.lineWidth = Math.max(1, Math.round(options.size * 0.002));
    ctx.stroke();

    // Preserve logo aspect ratio inside logoBoxSize
    const imgAspect = logoImg.naturalWidth > 0 && logoImg.naturalHeight > 0
      ? logoImg.naturalWidth / logoImg.naturalHeight
      : 1;
    let drawW = logoBoxSize;
    let drawH = logoBoxSize;
    if (imgAspect > 1) {
      drawH = logoBoxSize / imgAspect;
    } else if (imgAspect < 1) {
      drawW = logoBoxSize * imgAspect;
    }
    const drawX = (options.size - drawW) / 2;
    const drawY = (options.size - drawH) / 2;

    ctx.drawImage(logoImg, drawX, drawY, drawW, drawH);
    ctx.restore();
  }
}

export async function generateQrSvgString(options: QrRenderOptions): Promise<string> {
  const effectiveEcl: ErrorCorrectionLevel = options.logoDataUrl
    ? 'H'
    : options.errorCorrectionLevel;

  const baseSvg = await QRCode.toString(options.payload, {
    type: 'svg',
    width: options.size,
    margin: options.margin,
    errorCorrectionLevel: effectiveEcl,
    color: {
      dark: options.fgColor,
      light: options.bgColor,
    },
  });

  if (!options.logoDataUrl) {
    return baseSvg;
  }

  // Extract viewBox to position logo cleanly in SVG coordinate space
  const vbMatch = /viewBox="0 0 (\d+(?:\.\d+)?) (\d+(?:\.\d+)?)"/.exec(baseSvg);
  const vbSize = vbMatch ? Number.parseFloat(vbMatch[1]) : options.size;

  const ratio = Math.min(Math.max(options.logoSizePercent, 14), 26) / 100;
  const logoSize = vbSize * ratio;
  const pad = logoSize * 0.14;
  const frameSize = logoSize + pad * 2;
  const framePos = (vbSize - frameSize) / 2;
  const logoPos = (vbSize - logoSize) / 2;
  const rx = frameSize * 0.16;

  // Escape attribute characters safely
  const safeBg = options.bgColor.replace(/[^#a-zA-Z0-9(),.% ]/g, '');
  const safeHref = options.logoDataUrl.replace(/"/g, '&quot;');

  const logoOverlay = `<g><rect x="${framePos.toFixed(2)}" y="${framePos.toFixed(2)}" width="${frameSize.toFixed(2)}" height="${frameSize.toFixed(2)}" rx="${rx.toFixed(2)}" fill="${safeBg}" stroke="rgba(15,23,42,0.08)" stroke-width="${(vbSize * 0.003).toFixed(3)}"/><image href="${safeHref}" x="${logoPos.toFixed(2)}" y="${logoPos.toFixed(2)}" width="${logoSize.toFixed(2)}" height="${logoSize.toFixed(2)}" preserveAspectRatio="xMidYMid meet"/></g>`;

  return baseSvg.replace('</svg>', `${logoOverlay}</svg>`);
}

function triggerDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export async function downloadQrFile(
  format: 'png' | 'jpg' | 'svg',
  options: QrRenderOptions,
  filenameSlug: string
): Promise<void> {
  const safeSlug = filenameSlug.replace(/[^a-z0-9-_]/gi, '-').toLowerCase() || 'qr-code';
  const baseName = `qr-smart-hub-${safeSlug}-${options.size}px`;

  if (format === 'svg') {
    const svg = await generateQrSvgString(options);
    const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
    triggerDownload(blob, `${baseName}.svg`);
    return;
  }

  const canvas = document.createElement('canvas');
  await renderQrToCanvas(canvas, options);

  const mime = format === 'jpg' ? 'image/jpeg' : 'image/png';
  const quality = format === 'jpg' ? 0.96 : undefined;

  await new Promise<void>((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (!blob) {
          reject(new Error('Failed to export QR code image.'));
          return;
        }
        triggerDownload(blob, `${baseName}.${format}`);
        resolve();
      },
      mime,
      quality
    );
  });
}
