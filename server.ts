import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

const SITEMAP_PATHS = [
  { path: '/', changefreq: 'weekly', priority: '1.0' },
  { path: '/scanner', changefreq: 'monthly', priority: '0.9' },
  { path: '/guides', changefreq: 'monthly', priority: '0.9' },
  { path: '/about', changefreq: 'monthly', priority: '0.7' },
  { path: '/contact', changefreq: 'monthly', priority: '0.7' },
  { path: '/faq', changefreq: 'monthly', priority: '0.8' },
  { path: '/help', changefreq: 'monthly', priority: '0.8' },
  { path: '/privacy-policy', changefreq: 'yearly', priority: '0.5' },
  { path: '/terms', changefreq: 'yearly', priority: '0.5' },
  { path: '/disclaimer', changefreq: 'yearly', priority: '0.5' },
  { path: '/cookie-policy', changefreq: 'yearly', priority: '0.5' },
];

// Simple in-memory per-IP rate limiter for contact endpoint
const contactHits = new Map<string, number[]>();
const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_MAX_REQUESTS = 6;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (contactHits.get(ip) || []).filter((t) => now - t < RATE_WINDOW_MS);
  if (timestamps.length >= RATE_MAX_REQUESTS) {
    contactHits.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  contactHits.set(ip, timestamps);
  return false;
}

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function getBaseUrl(req: express.Request): string {
  const configured = (process.env.APP_URL || '').trim();
  if (configured) {
    try {
      const parsed = new URL(configured);
      if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
        return `${parsed.protocol}//${parsed.host}`;
      }
    } catch {
      // Ignore malformed APP_URL
    }
  }
  const host = req.get('host');
  if (host && /^[a-zA-Z0-9.-]+(?::\d{1,5})?$/.test(host)) {
    const proto = req.protocol === 'https' ? 'https' : 'http';
    return `${proto}://${host}`;
  }
  return 'https://barcode-generator-free.vercel.app';
}

function injectVerificationMeta(html: string): string {
  let output = html;

  const siteVerification = (process.env.GOOGLE_SITE_VERIFICATION || '').trim();
  if (siteVerification && /^[a-zA-Z0-9_-]{8,128}$/.test(siteVerification)) {
    output = output.replace(
      '<!-- GOOGLE_SITE_VERIFICATION_META -->',
      `<meta name="google-site-verification" content="${escapeHtmlAttr(siteVerification)}" />`
    );
  }

  const adsenseClient = (process.env.GOOGLE_ADSENSE_CLIENT || '').trim();
  if (adsenseClient && /^ca-pub-\d{10,20}$/.test(adsenseClient)) {
    const safeClient = escapeHtmlAttr(adsenseClient);
    output = output.replace(
      '<!-- GOOGLE_ADSENSE_SCRIPT -->',
      `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${safeClient}" crossorigin="anonymous"></script>`
    );
  }

  return output;
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.disable('x-powered-by');
  app.use(express.json({ limit: '16kb' }));

  // Basic security headers compatible with iframe previews
  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  // Dynamic robots.txt using real APP_URL when configured
  app.get('/robots.txt', (req, res) => {
    const baseUrl = getBaseUrl(req);
    const body = `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${baseUrl}/sitemap.xml\n`;
    res.type('text/plain').send(body);
  });

  // Dynamic sitemap.xml covering all website routes
  app.get('/sitemap.xml', (req, res) => {
    const baseUrl = getBaseUrl(req);
    const urls = SITEMAP_PATHS.map(
      (item) =>
        `  <url>\n    <loc>${escapeXml(`${baseUrl}${item.path}`)}</loc>\n    <changefreq>${item.changefreq}</changefreq>\n    <priority>${item.priority}</priority>\n  </url>`
    ).join('\n');
    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
    res.type('application/xml').send(xml);
  });

  // Honest contact form API endpoint
  app.post('/api/contact', async (req, res) => {
    const clientIp = req.ip || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        delivered: false,
        error: 'Too many requests. Please wait a few minutes before submitting again.',
      });
      return;
    }

    const body = req.body as Record<string, unknown> | undefined;
    if (!body || typeof body !== 'object') {
      res.status(400).json({ delivered: false, error: 'Invalid request body.' });
      return;
    }

    const websiteHoneypot = typeof body.website === 'string' ? body.website.trim() : '';
    if (websiteHoneypot) {
      res.status(400).json({ delivered: false, error: 'Submission rejected.' });
      return;
    }

    const fullName = typeof body.fullName === 'string' ? body.fullName.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const subject = typeof body.subject === 'string' ? body.subject.trim() : '';
    const message = typeof body.message === 'string' ? body.message.trim() : '';

    if (fullName.length < 2 || fullName.length > 120) {
      res.status(400).json({ delivered: false, error: 'Please provide a valid full name (2–120 characters).' });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 200) {
      res.status(400).json({ delivered: false, error: 'Please provide a valid email address.' });
      return;
    }
    if (subject.length < 3 || subject.length > 200) {
      res.status(400).json({ delivered: false, error: 'Please provide a subject (3–200 characters).' });
      return;
    }
    if (message.length < 10 || message.length > 4000) {
      res.status(400).json({ delivered: false, error: 'Please provide a message (10–4000 characters).' });
      return;
    }

    const resendApiKey = (process.env.RESEND_API_KEY || '').trim();
    const toEmail = (process.env.CONTACT_TO_EMAIL || '').trim();
    const fromEmail = (process.env.CONTACT_FROM_EMAIL || '').trim();

    if (!resendApiKey || !toEmail || !fromEmail) {
      res.status(503).json({
        delivered: false,
        configured: false,
        message:
          'Server email delivery is not configured yet (RESEND_API_KEY, CONTACT_TO_EMAIL, and CONTACT_FROM_EMAIL are empty). Your message was not sent automatically—please use the Copy Message or Open in Email App buttons below.',
      });
      return;
    }

    try {
      const emailResponse = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: email,
          subject: `[QR Smart Hub Contact] ${subject}`,
          text: `From: ${fullName} <${email}>\nSubject: ${subject}\n\n${message}`,
        }),
      });

      if (!emailResponse.ok) {
        res.status(502).json({
          delivered: false,
          error: 'The email provider rejected the message. Please try emailing us directly.',
        });
        return;
      }

      res.status(200).json({
        delivered: true,
        message: 'Thank you. Your message has been sent successfully.',
      });
    } catch {
      res.status(502).json({
        delivered: false,
        error: 'Could not connect to the email provider. Please try again later or email us directly.',
      });
    }
  });

  if (!isProduction) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'custom',
    });
    app.use(vite.middlewares);

    app.get('*', async (req, res, next) => {
      if (req.originalUrl.startsWith('/api/')) {
        next();
        return;
      }
      try {
        const templatePath = path.resolve(__dirname, 'index.html');
        let template = fs.readFileSync(templatePath, 'utf-8');
        template = await vite.transformIndexHtml(req.originalUrl, template);
        template = injectVerificationMeta(template);
        res.status(200).set({ 'Content-Type': 'text/html; charset=utf-8' }).end(template);
      } catch (err) {
        next(err);
      }
    });
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    const indexPath = path.resolve(distDir, 'index.html');

    app.use(express.static(distDir, { index: false }));
    app.get('*', (_req, res) => {
      if (!fs.existsSync(indexPath)) {
        res.status(404).send('Build output not found. Run npm run build first.');
        return;
      }
      const rawHtml = fs.readFileSync(indexPath, 'utf-8');
      res.status(200).set({ 'Content-Type': 'text/html; charset=utf-8' }).end(injectVerificationMeta(rawHtml));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`QR Smart Hub server listening on port ${PORT}`);
  });
}

startServer();
