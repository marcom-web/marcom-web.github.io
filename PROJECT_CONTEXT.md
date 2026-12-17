# Marcom Growth website: project context

## Overview

Marketing site for **Marcom Growth**, a Richmond, Texas agency that builds websites, online stores, SEO and AI automation for service businesses in the US, Canada, the UK and Australia.

- Live site: https://marcom-web.github.io/
- Repo: https://github.com/marcom-web/marcom-web.github.io (branch `main`, deployed by GitHub Actions)

The site is a single React + Vite app. Earlier versions are in git history:

| Earlier version | Where it is now |
| --- | --- |
| The React site (Three.js logo hero, 23-client portfolio) | git history before commit `debdf2b` |
| The 3D street hero (canvas frames of a shop street) | git history up to commit `acf7089` (`src/components/Hero.jsx`) |
| The "3D street" static site | repo `marcom-web/marcom-3d` |

The homepage opens with a scroll story on a 3D dot globe, in the Marcom brand (dark navy, red, Montserrat + Roboto).

## Features

- **Globe scroll story** (`Story.jsx` + `src/globe/story.js`). One pinned section, 600vh tall (520vh on phones):
  1. Hero: headline, CTAs and trust list over a glowing dot globe with arcs leaving Richmond, TX.
  2. The globe turns and zooms into the US.
  3. Pins drop on the cities of 12 US clients while a list counts them.
  4. The first 8 pins grow into cards with that client's website, settling into a 4×2 grid ("Our work"). `#work` lands here.
- **More of our work** (`Abroad.jsx`): a slider with the other 15 sites (4 US, plus Canada, the UK and Australia).
- **Project popup**: every portfolio card opens a dark popup (big preview in a browser frame, description, type, industry, "Visit the website"). One `ProjectHost` serves the whole page; cards call `openProject(index)`.
- **Industry pages.** Cleaning, events, home repair, locksmith, online store, painting, property and restaurant. Each is prerendered as `/<key>.html` with its own headline, "What a ___ website needs" block, preselected plan-picker answers, prefilled WhatsApp message, title, description and canonical URL.
- **What we do**: a bento grid of 4 animated tiles (website preview cycling real client sites, Google ranking, AI missed-call reply chat, brand kit).
- **Pricing**: Website, Online store and SEO tabs with Christmas prices and "Save X%" badges. A slim plan picker (two questions) highlights the matching plan with "Recommended for you" and slides to it.
- **How it works**: a timeline whose red line draws with scroll; each step lights up, ending on "You're on the map".
- **FAQ** (also output as FAQPage structured data), **contact form** (with the 3D brand mark), **footer** with industry links and small WhatsApp / Instagram / Facebook / email / phone icons.
- **Navigation**: Our work, What we do, Pricing, How it works, FAQ. Labels match the section names; the current section is underlined while scrolling.
- **Floating WhatsApp button** (official logo) on desktop and a **Call / WhatsApp / Free quote** bar on phones.
- **Cookie consent.** Only shown when analytics or ad pixel IDs are set. Pixels load only after "Accept".
- **Motion** (details in DESIGN_SYSTEM.md → Animations): Lenis smooth wheel scrolling, slow wipe-fill pill buttons, 3D flip-up titles, card tilt, staggered reveals, a scroll progress bar and a brand-red scrollbar. All off for reduced motion.

## Folder structure

```
index.html              page shell; <!--app-head--> and <!--app-html--> are filled per page at build time
src/
  data.jsx              ALL copy, prices, portfolio (WORK + GEO coordinates), US / ABROAD lists, industries, FAQ, contact details, form endpoint
  hooks.js              lead form, validation and spam protection, analytics and pixels, reveal-on-scroll, shared events (bus, openProject, pickTab, pickService)
  motion.js             smooth scroll (Lenis), 3D card tilt, scroll-linked 3D (--p / --q)
  icons.jsx             inline SVG icons (incl. the official WhatsApp logo)
  App.jsx               page layout (takes tradeKey: '' for home or an industry key)
  main.jsx              browser entry: hydrates the prerendered HTML
  entry-server.jsx      build entry: renders each page and builds its <head> (title, meta, JSON-LD)
  styles.css            the whole design system and layout (see DESIGN_SYSTEM.md)
  globe/
    land.js             simplified world land polygons and a fast dot-grid fill
    story.js            the three.js globe, arcs, pins and the card animation (lazy-loaded)
  components/
    Chrome.jsx          Header (with current-section highlight), FloatingContact, Consent
    Story.jsx           GlobeHero: the prerendered hero, city list and cards; boots story.js after load
    Abroad.jsx          "More of our work" slider
    Services.jsx        Marquee, Services (bento grid), Niche (industry pages)
    Work.jsx            Slider (shared), ProjectHost + project popup
    Pricing.jsx         Pricing (with plan picker), Steps (timeline), Faq
    Footer.jsx          Contact form (with the 3D brand mark), Footer
    Split.jsx           splits a section title into words for the 3D reveal
scripts/prerender.mjs   writes index.html + one page per industry, inlines CSS, writes sitemap.xml, .br/.gz copies
scripts/package-hostinger.mjs   makes hostinger/ and marcom-growth-hostinger.zip (npm run build:hostinger)
deploy/hostinger/       .htaccess for Apache/LiteSpeed hosts and README.md (how to upload to a Hostinger subdomain)
public/
  fonts/                montserrat.woff2, roboto.woff2 (self-hosted variable fonts, latin, from @fontsource-variable)
  images/               logo.png, mark.webp (brand mark), og-image.jpg (social preview)
  images/work/          portfolio screenshots: <client>.webp (960 wide, popup) and <client>-640.webp (cards)
  favicon.ico, favicon-64.png, apple-touch-icon.png, privacy.html, brief.html, robots.txt, sitemap.xml
.env.example            optional settings (copy to .env; .env is git-ignored), incl. VITE_SITE_URL
```

The unused leftovers (old street frames, old 3D files, old fonts, `*.jpg` originals, `s-*.webp`) were removed on 18 Dec; they are in git history before that.

## Tech stack

- **React 19**, written against React. Production builds swap in **Preact** (`preact/compat`, same API) to keep the JavaScript small; see `vite.config.js`. Build with full React using `REACT_RUNTIME=react npm run build`.
- **Vite 8.** Pages are prerendered with `renderToString`, then hydrated in the browser.
- **three.js 0.170** for the globe only, in its own lazy chunk (~125 KB gzipped). On desktop it loads after the first interaction (scroll, pointer, key) or 3.5 s after load. **On phones it loads only on the first touch or scroll**, with fewer dots and a lower pixel ratio. It never delays the first paint.
- **Speed rules that matter on phones:**
  - Sections below the globe use `content-visibility: auto`, so the browser skips laying them out until they come near the screen (this cut first layout from ~650 ms to ~150 ms on a throttled phone).
  - The story layers (cities, cards, pins) are `display: none` until the globe boots (`.story.boot`).
  - The globe loop writes styles through `css()` / `cssVar()`, which skip unchanged values. Scroll handlers read first, then write, once per frame.
  - Don't animate `background-position` or other paint-heavy properties on scroll; use `transform` and `opacity`.
- Plain CSS with custom properties. No UI framework.
- Hosted on **GitHub Pages**, deployed by `.github/workflows/deploy.yml` on every push to `main`.

### How the globe story works (`src/globe/story.js`)

- **Progress.** One value `p` (0–1) from the scroll position inside `.story`. Stages: hero 0–.16, zoom .16–.40, cities .40–.66, cards .68–.94.
- **Globe.** ~15,000 land dots (scanline fill in `land.js`, ~36 ms), a rim glow shader and arcs with travelling light sprites.
- **Pins, tags and cards are HTML**, placed by projecting 3D points to the screen, so they stay sharp and clickable. Card slots are computed under the `.sg-whead` heading: 4×2 on desktop, 2×4 on phones (`GRID = 8` in `data.jsx`).
- **Pausing.** Rendering runs only while the section is on screen. Card images load from `data-src` once the cards start.
- **Fallbacks.** No WebGL → the CSS poster globe stays. Reduced motion → the `.still` hero without the pinned story.

## How the forms and WhatsApp work

**Contact form** (`Contact` in `Footer.jsx`, logic in `useLeadForm` in `hooks.js`):

- **Fields:** name, business name, phone, email, service, message, plus a hidden honeypot field `_hp`.
- **Validation:** name and **email** are required; phone is optional. Email format is checked, phone needs at least 7 digits, and the message is capped at 1,500 characters.
- **Spam protection:** if the honeypot is filled, or the form is sent less than 2.5 s after the page loaded, the visitor sees "sent" but nothing is sent.
- **Sending:** a `POST` (`mode: 'no-cors'`, URL-encoded) to the Google Apps Script web app in `SITE.leadsUrl` (`src/data.jsx`). You can override it with `VITE_LEADS_URL` in `.env`.
- **Fields sent**, the same as every earlier version of the site:
  - `name`, `email`, `phone`, `form` (= `Contact`), `page` (the URL)
  - `msg` = `[service] Business: <biz>. Page: <industry or home>. <message>` plus `(Ad: utm_source=…, gclid=…)` when the visitor came from an ad
- **States:** sending (spinner, button disabled), sent (thank-you panel with "Continue on WhatsApp"), error (network failure or 10 s timeout, with a "send it on WhatsApp instead" link).
- `no-cors` means the browser can't read the script's reply, so a request that reaches Google counts as sent.
- **Recipient:** every enquiry must reach **sales@marcomgrowth.com**. The address is set inside the Apps Script, not in this repo.
- **Prefill:** pricing cards and the plan picker can fill the form through `pickService()` and the `biz` event in `hooks.js`.

**WhatsApp:** +1 (214) 896-4237 (`SITE.whatsapp`).
- Every button uses `waHello(noun)`, for example "Hi Marcom Growth, I want a website for my locksmith business."
- The price finder sends the chosen plan and price.
- After a form is sent, "Continue on WhatsApp" carries the visitor's details.

**Phone:** +1 (281) 805-2090. **Email:** sales@marcomgrowth.com.

**Analytics:** set `VITE_GA4`, `VITE_GOOGLE_ADS` + `VITE_GOOGLE_ADS_LABEL`, `VITE_META_PIXEL`, `VITE_TIKTOK` in `.env`. The site then records:
- `generate_lead`, plus a Google Ads conversion, Meta `Lead` and TikTok `SubmitForm`
- `contact_click` (call/WhatsApp), `plan_chosen` (`name_on_street` came from the old street and is no longer sent)

## Run, build and deploy

```bash
npm install            # Node 20+
npm run dev            # local dev server (http://localhost:5173, ?trade=locksmith previews an industry page)
npm run build          # dist/: 9 prerendered pages, inlined CSS, sitemap.xml, .br/.gz copies
npm run preview        # serve dist/ locally
npm run build:hostinger  # build, then hostinger/ + marcom-growth-hostinger.zip (see deploy/hostinger/README.md)
```

**Site address:** `VITE_SITE_URL` in `.env` sets the address used in canonical links, the sitemap, robots.txt and social previews (default https://marcom-web.github.io/).

**Hostinger:** `npm run build:hostinger`, then upload and extract the zip in the subdomain folder. Steps in `deploy/hostinger/README.md`.

**Deploying:** push to `main`. GitHub Actions runs `npm ci && npm run build` and publishes `dist/` to Pages (Settings → Pages → Source: GitHub Actions).

**Adding an industry page:** add an entry to `TRADES` in `src/data.jsx`. The build creates the page and adds it to the sitemap, the industries grid and the footer.

## Quality bar

**Lighthouse** (local build, 16 Dec 2026, after the phone speed work):

| | Performance | Accessibility | Best practices | SEO |
| --- | --- | --- | --- | --- |
| Mobile | ~90 (89–93) | 100 | 100 | 100 |
| Desktop | 100 | 100 | 100 | 100 |

- Mobile was ~69 before: the fix was skipping off-screen layout and starting the globe on the first touch on phones (see Tech stack → Speed rules).
- `content-visibility` is on `.abroad, .svc-sec, .pricing, .steps-sec, .faq` only. On `.contact` it made the footer links fail the touch-target audit, so keep it off there and off the footer.
- No sideways scrolling at 360, 390, 768, 1024, 1440 or 1920 px. Layout shift: 0.
- SEO: unique title, description and canonical per page, Open Graph and Twitter cards, ProfessionalService + WebSite + FAQPage structured data, sitemap.xml and robots.txt.

## Instructions for Future AI Modifications

- **Use only the existing colors, fonts and components.** Tokens live at the top of `src/styles.css` and are listed in `DESIGN_SYSTEM.md`. Reuse `.btn` variants, `.card`, `.chip`, `.tabs`, `Slider`, `Shot` and `.head` rather than inventing new ones.
- **Never change the form recipient (sales@marcomgrowth.com) or the WhatsApp setup unless asked.** That covers:
  - `SITE.leadsUrl`, the field names sent (`name`, `email`, `phone`, `msg`, `form`, `page`) and the honeypot
  - `SITE.whatsapp`, `waHello()` / `waLink()`
  If the endpoint must change, keep the same fields and confirm that enquiries still reach sales@marcomgrowth.com.
- **Keep the speed and responsiveness standards:**
  - Lighthouse 90+ on mobile and desktop, CLS 0, no horizontal scrolling from 360 px up.
  - Images in WebP with `width`/`height` set; `loading="lazy"` below the fold.
  - No new render-blocking resources, and no large libraries for small effects.
  - Don't preload large images in the hero, and don't add anything that makes the browser scroll on load (it stops Chrome measuring the largest paint).
  - Never put `backdrop-filter` over the moving globe canvas.
- **Content lives in `src/data.jsx`.** Never invent testimonials, numbers, guarantees or offers. Keep prices in USD and in sync with the real offer.
- **Update this file and `DESIGN_SYSTEM.md` whenever the design, structure, forms or deploy process change.**
