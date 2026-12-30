import fs from 'fs';
import path from 'path';
import { fileURLToPath, pathToFileURL } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const distDir = path.resolve(rootDir, 'dist');
const ssrOutDir = path.resolve(rootDir, '.prerender');
const ssrEntryPath = path.resolve(ssrOutDir, 'entry-prerender.js');
const templatePath = path.resolve(distDir, 'index.html');

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function updateMetaTag(html, attrName, attrValue, content) {
  const escaped = escapeHtml(content);
  const pattern = new RegExp(
    `(<meta\\s+[^>]*${attrName}=["']${attrValue}["'][^>]*content=)(["'])[^"']*\\2`,
    'i'
  );
  if (pattern.test(html)) {
    return html.replace(pattern, (_match, prefix, quote) => `${prefix}${quote}${escaped}${quote}`);
  }
  return html.replace('</head>', () => `    <meta ${attrName}="${attrValue}" content="${escaped}" />\n  </head>`);
}

function setCanonical(html, canonicalUrl) {
  const escaped = escapeHtml(canonicalUrl);
  const pattern = /<link\s+[^>]*rel=["']canonical["'][^>]*>/i;
  const tag = `<link rel="canonical" href="${escaped}" />`;
  if (pattern.test(html)) {
    return html.replace(pattern, () => tag);
  }
  return html.replace('</head>', () => `    ${tag}\n  </head>`);
}

function injectPrerenderedHtml(template, meta, origin, bodyHtml) {
  let output = template;

  const title = escapeHtml(meta.title);
  output = output.replace(/<title>[\s\S]*?<\/title>/i, () => `<title>${title}</title>`);

  output = updateMetaTag(output, 'name', 'description', meta.description);
  output = updateMetaTag(output, 'property', 'og:title', meta.title);
  output = updateMetaTag(output, 'property', 'og:description', meta.description);
  output = updateMetaTag(output, 'name', 'twitter:title', meta.title);
  output = updateMetaTag(output, 'name', 'twitter:description', meta.description);

  // Ensure robots meta explicitly permits indexing
  output = updateMetaTag(output, 'name', 'robots', 'index, follow');

  if (origin) {
    const canonicalPath = meta.path === '/' ? '/' : meta.path;
    const canonicalUrl = `${origin}${canonicalPath}`;
    output = setCanonical(output, canonicalUrl);
    output = updateMetaTag(output, 'property', 'og:url', canonicalUrl);
  }

  const rootPlaceholder = '<div id="root"></div>';
  if (!output.includes(rootPlaceholder)) {
    throw new Error('Could not find <div id="root"></div> placeholder in dist/index.html');
  }
  output = output.replace(rootPlaceholder, () => `<div id="root">${bodyHtml}</div>`);

  return output;
}

async function run() {
  if (!fs.existsSync(templatePath)) {
    throw new Error('dist/index.html not found. Run vite build first.');
  }
  if (!fs.existsSync(ssrEntryPath)) {
    throw new Error('.prerender/entry-prerender.js not found. Run vite build --ssr first.');
  }

  const template = fs.readFileSync(templatePath, 'utf-8');
  const mod = await import(pathToFileURL(ssrEntryPath).href);
  const { PRERENDER_ROUTES, PAGE_META, getCanonicalOrigin, renderRoute } = mod;
  const origin = (getCanonicalOrigin && getCanonicalOrigin()) || 'https://barcode-generator-free.vercel.app';

  for (const route of PRERENDER_ROUTES) {
    const meta = PAGE_META[route] || PAGE_META['/'];
    const bodyHtml = renderRoute(route);
    const fullHtml = injectPrerenderedHtml(template, meta, origin, bodyHtml);

    if (route === '/') {
      fs.writeFileSync(path.resolve(distDir, 'index.html'), fullHtml, 'utf-8');
      console.log('Prerendered / -> dist/index.html');
    } else {
      const slug = route.replace(/^\/+|\/+$/g, '');
      const outPath = path.resolve(distDir, `${slug}.html`);
      fs.mkdirSync(path.dirname(outPath), { recursive: true });
      fs.writeFileSync(outPath, fullHtml, 'utf-8');
      console.log(`Prerendered ${route} -> dist/${slug}.html`);
    }
  }

  // Clean up temporary SSR bundle
  fs.rmSync(ssrOutDir, { recursive: true, force: true });
}

run().catch((err) => {
  console.error('Prerender failed:', err);
  process.exit(1);
});
