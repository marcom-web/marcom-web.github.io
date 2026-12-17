// Turns the Vite client build into fully rendered static HTML pages (for SEO and fast first paint):
// index.html plus one page per industry (cleaning.html, locksmith.html ...). Inlines the CSS, moves the
// app script to the end of <body>, updates the sitemap and writes Brotli + gzip copies of text files.
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { pathToFileURL } from 'node:url';

const dist = path.resolve('dist');
const ssr = path.resolve('dist-ssr');
const { render, head, PAGES, SITE } = await import(pathToFileURL(path.join(ssr, 'entry-server.js')).href);

let tpl = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
// inline the stylesheet Vite linked in <head>
tpl = tpl.replace(/<link rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/g, (_, href) => {
  const file = path.join(dist, href);
  const css = fs.readFileSync(file, 'utf8');
  fs.rmSync(file);
  return `<style>${css}</style>`;
});
const moduleTag = tpl.match(/<script type="module" crossorigin src="[^"]+"><\/script>/)?.[0];
if (!moduleTag) throw new Error('module script not found');
tpl = tpl.replace(moduleTag, '').replace('</body>', moduleTag + '\n</body>');

const today = new Date().toISOString().slice(0, 10);
const urls = [];
for (const key of PAGES) {
  const html = tpl
    .replace('<!--app-head-->', head(key))
    .replace('<!--app-html-->', render(key))
    .replace('<body data-trade="">', `<body data-trade="${key}">`);
  fs.writeFileSync(path.join(dist, key ? key + '.html' : 'index.html'), html);
  urls.push(SITE.url + (key ? key + '.html' : ''));
}
urls.push(SITE.url + 'privacy.html');
// the static pages and robots.txt carry the address too
for (const f of ['robots.txt', 'privacy.html', 'brief.html']) {
  const p = path.join(dist, f);
  if (fs.existsSync(p)) fs.writeFileSync(p, fs.readFileSync(p, 'utf8').split('https://marcom-web.github.io/').join(SITE.url));
}
fs.writeFileSync(path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${u}</loc><lastmod>${today}</lastmod></url>`).join('\n')}\n</urlset>\n`);
fs.rmSync(ssr, { recursive: true, force: true });

// precompress text assets (served by Cloudflare/Netlify; GitHub Pages gzips on its own)
const TEXT = /\.(html|js|mjs|css|svg|xml|txt|json|ico|webmanifest)$/;
const rows = [];
const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).forEach((d) => {
  const f = path.join(dir, d.name);
  if (d.isDirectory()) return walk(f);
  if (!TEXT.test(f)) return;
  const buf = fs.readFileSync(f);
  if (buf.length < 1024) return;
  fs.writeFileSync(f + '.br', zlib.brotliCompressSync(buf, { params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 11 } }));
  fs.writeFileSync(f + '.gz', zlib.gzipSync(buf, { level: 9 }));
  rows.push([path.relative(dist, f), buf.length]);
});
walk(dist);
console.log(`Prerendered ${PAGES.length} pages: ${PAGES.map((k) => (k || 'index') + '.html').join(', ')}`);
