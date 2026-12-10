# Marcom Growth website

React + Vite source for https://marcom-web.github.io/.

The site is **prerendered**: `npm run build` renders every section to static HTML (good for SEO and first paint),
inlines the CSS, then the small JS bundle hydrates it so tabs, filters, pricing, forms and the popup work.
Every text file in `dist/` also gets a Brotli (`.br`) and gzip (`.gz`) copy.

## Commands

| Command | What it does |
| --- | --- |
| `npm install` | Install dependencies (Node 20+) |
| `npm run dev` | Local dev server with hot reload |
| `npm run build` | Production build into `dist/` (prerender + CSS inline + Brotli/gzip) |
| `npm run preview` | Serve the built `dist/` |
| `node scripts/serve-dist.mjs` | Serve `dist/` with the precompressed Brotli files, like a CDN would |

## Where things live

- `src/data.jsx` – all copy, client portfolio, prices, FAQ, contact details. Edit content here.
- `src/components/` – one file per page area (header, hero, services, work, pricing/FAQ, footer/popup).
- `src/styles.css` – the site's styles.
- `public/` – images, fonts, favicon, `robots.txt`, `sitemap.xml`, `privacy.html`, `brief.html`, the 3D hero (`hero3d.min.js`).
- `index.html` – page shell: SEO meta tags, structured data and the splash intro.
- `scripts/prerender.mjs` – build step that renders the HTML and writes `.br` / `.gz` files.

## Runtime

The code is written against React. Production builds swap in `preact/compat` (same API, ~4 KB) to keep the
JavaScript small: 17 KB Brotli instead of ~68 KB. Build with the full React runtime using
`REACT_RUNTIME=react npm run build`.

## Deploying

`.github/workflows/deploy.yml` builds and publishes to GitHub Pages on every push to `main`.
One-time setup: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

GitHub Pages serves gzip itself but ignores precompressed `.br` files. To serve Brotli, host `dist/` on
Cloudflare Pages, Netlify or Vercel (they serve Brotli automatically), or put Cloudflare in front of GitHub Pages.
