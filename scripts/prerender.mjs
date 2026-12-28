import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { render, routes } from '../dist-ssr/entry-server.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const distDir = join(root, 'dist');
const ORIGIN = 'https://barcode-generator-free.vercel.app';

const template = readFileSync(join(distDir, 'index.html'), 'utf-8');

function escapeHtml(value) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function setTag(html, pattern, replacement) {
  if (!pattern.test(html)) {
    throw new Error(`Prerender: pattern not found in template: ${pattern}`);
  }
  return html.replace(pattern, replacement);
}

for (const route of routes) {
  const appHtml = render(route.path);
  const canonical = `${ORIGIN}${route.path === '/' ? '/' : route.path}`;
  const title = escapeHtml(route.title);
  const description = escapeHtml(route.description);

  let html = template;
  html = setTag(html, /<title>[\s\S]*?<\/title>/, `<title>${title}</title>`);
  html = setTag(
    html,
    /(<meta\s+name="description"\s+content=")[^"]*(")/,
    `$1${description}$2`
  );
  html = setTag(
    html,
    /(<meta\s+name="robots"\s+content=")[^"]*(")/,
    `$1${route.noindex ? 'noindex, follow' : 'index, follow'}$2`
  );
  html = setTag(
    html,
    /(<link\s+rel="canonical"\s+href=")[^"]*(")/,
    `$1${canonical}$2`
  );
  html = setTag(
    html,
    /(<meta\s+property="og:title"\s+content=")[^"]*(")/,
    `$1${title}$2`
  );
  html = setTag(
    html,
    /(<meta\s+property="og:description"\s+content=")[^"]*(")/,
    `$1${description}$2`
  );
  html = setTag(
    html,
    /(<meta\s+property="og:url"\s+content=")[^"]*(")/,
    `$1${canonical}$2`
  );
  html = setTag(
    html,
    /(<meta\s+name="twitter:title"\s+content=")[^"]*(")/,
    `$1${title}$2`
  );
  html = setTag(
    html,
    /(<meta\s+name="twitter:description"\s+content=")[^"]*(")/,
    `$1${description}$2`
  );
  html = setTag(
    html,
    /<div id="root"><\/div>/,
    `<div id="root">${appHtml}</div>`
  );

  const outFile =
    route.path === '/404'
      ? join(distDir, '404.html')
      : route.path === '/'
        ? join(distDir, 'index.html')
        : join(distDir, route.path, 'index.html');

  mkdirSync(dirname(outFile), { recursive: true });
  writeFileSync(outFile, html);
  console.log(`prerendered ${route.path} -> ${outFile}`);
}
