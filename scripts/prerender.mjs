// Turns the Vite client build into fully rendered static HTML (for SEO and fast first paint),
// inlines the CSS (no render-blocking request), then writes Brotli + gzip copies of every text file.
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { pathToFileURL } from 'node:url';

const dist = path.resolve('dist');
const ssr = path.resolve('dist-ssr');
const { render, faqJsonLd } = await import(pathToFileURL(path.join(ssr, 'entry-server.js')).href);

let html = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
html = html
  .replace('<!--app-html-->', render())
  .replace('<!--app-head-->', `<script type="application/ld+json">${faqJsonLd}</script>`);

// inline the stylesheet Vite linked in <head>
html = html.replace(/<link rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/g, (_, href) => {
  const file = path.join(dist, href);
  const css = fs.readFileSync(file, 'utf8');
  fs.rmSync(file);
  return `<style>${css}</style>`;
});
// load the app bundle after the content: move Vite's module script from <head> to the end of <body>
const moduleTag = html.match(/<script type="module" crossorigin src="[^"]+"><\/script>/)?.[0];
if (!moduleTag) throw new Error('module script not found');
html = html.replace(moduleTag, '').replace('</body>', moduleTag + '\n</body>');
fs.writeFileSync(path.join(dist, 'index.html'), html);
fs.rmSync(ssr, { recursive: true, force: true });

// precompress text assets
const TEXT = /\.(html|js|mjs|css|svg|xml|txt|json|ico|webmanifest)$/;
const rows = [];
const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).forEach((d) => {
  const f = path.join(dir, d.name);
  if (d.isDirectory()) return walk(f);
  if (!TEXT.test(f)) return;
  const buf = fs.readFileSync(f);
  if (buf.length < 1024) return;
  const br = zlib.brotliCompressSync(buf, { params: {
    [zlib.constants.BROTLI_PARAM_QUALITY]: 11,
    [zlib.constants.BROTLI_PARAM_SIZE_HINT]: buf.length,
  } });
  const gz = zlib.gzipSync(buf, { level: 9 });
  fs.writeFileSync(f + '.br', br);
  fs.writeFileSync(f + '.gz', gz);
  rows.push([path.relative(dist, f), buf.length, gz.length, br.length]);
});
walk(dist);
const kb = (n) => (n / 1024).toFixed(1).padStart(7) + ' KB';
console.log('\nfile'.padEnd(34) + 'raw'.padStart(10) + 'gzip'.padStart(11) + 'brotli'.padStart(11));
rows.sort((a, b) => b[1] - a[1]).forEach(([f, a, g, b]) => console.log(f.padEnd(33) + kb(a) + kb(g) + kb(b)));
console.log('\nPrerendered dist/index.html with inlined CSS.');
