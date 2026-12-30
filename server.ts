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
    app.get('*', (req, res) => {
      const cleaned = (req.path || '/').replace(/\/+$/, '') || '/';
      const mapped = cleaned === '/contact-us' ? '/contact' : cleaned;
      let targetPath = indexPath;

      if (mapped !== '/' && /^\/[a-z0-9-]+$/.test(mapped)) {
        const candidate = path.resolve(distDir, `${mapped.slice(1)}.html`);
        if (candidate.startsWith(distDir + path.sep) && fs.existsSync(candidate)) {
          targetPath = candidate;
        }
      }

      if (!fs.existsSync(targetPath)) {
        res.status(404).send('Build output not found. Run npm run build first.');
        return;
      }
      const rawHtml = fs.readFileSync(targetPath, 'utf-8');
      res.status(200).set({ 'Content-Type': 'text/html; charset=utf-8' }).end(injectVerificationMeta(rawHtml));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`QR Smart Hub server listening on port ${PORT}`);
  });
}

startServer();
