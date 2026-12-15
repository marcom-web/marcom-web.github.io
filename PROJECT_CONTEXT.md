# Marcom Growth website: project context

## Overview

Marketing site for **Marcom Growth**, a Richmond, Texas agency that builds websites, online stores, SEO and AI automation for service businesses in the US, Canada, the UK and Australia.

- Live site: https://marcom-web.github.io/
- Repo: https://github.com/marcom-web/marcom-web.github.io (branch `main`, deployed by GitHub Actions)

The site is a single React + Vite app. It replaced two earlier sites:

| Earlier site | Where it is now |
| --- | --- |
| The React site (Three.js logo hero, 23-client portfolio) | git history before commit `debdf2b` |
| The "3D street" static site | repo `marcom-web/marcom-3d` |

The homepage opens with the 3D street. Most content comes from the street site, plus the full portfolio from the old React site.

## Features

- **3D street hero.** Scrolling moves a camera along a street at dusk. Every shop window shows a real client's website.
  - A route line along the top marks each shop as a stop, and a caption offers "Visit their site".
  - The street ends at an empty shop. Visitors type their business name and it appears live on the shop screen, and the contact form's business field fills in.
- **Industry pages.** Cleaning, events, home repair, locksmith, online store, painting, property and restaurant. Each is prerendered as `/<key>.html` with its own:
  - headline, intro and "What a ___ website needs" block
  - preselected price finder answers and portfolio filter
  - prefilled WhatsApp message
  - title, description and canonical URL
- **Services**: website, SEO, AI assistant, branding.
- **Portfolio**: 23 live client sites with industry filters, a swipeable slider, and a details popup for each project.
- **Industries grid** linking to the industry pages.
- **Price finder**: 2 questions lead to a recommended plan, then "Get this plan" (prefills the form) or WhatsApp.
- **Pricing**: Website, Online store and SEO tabs. Christmas prices with "Save X%" badges, in a slider.
- **Steps, FAQ** (also output as FAQPage structured data), **social tiles**, **contact form**, **footer**.
- **Floating WhatsApp button** on desktop and a **Call / WhatsApp / Free quote** bar on phones.
- **Cookie consent.** Only shown when analytics or ad pixel IDs are set. Pixels load only after "Accept".
- **Motion** (`src/motion.js`, details in DESIGN_SYSTEM.md → Animations):
  - smooth, weighted wheel scrolling (Lenis, ~6.5 KB gzipped, loaded after `load` in its own chunk)
  - pill buttons with a wipe fill and a rotating arrow badge
  - 3D flip-up section titles, 3D tilt on cards, scroll-linked 3D services images and a 3D brand mark in the contact section
  - all of it is off for reduced motion; tilt is mouse-only; touch keeps native scrolling

## Folder structure

```
index.html              page shell; <!--app-head--> and <!--app-html--> are filled per page at build time
src/
  data.jsx              ALL copy, prices, portfolio, industries, FAQ, contact details, form endpoint
  hooks.js              lead form, validation and spam protection, analytics and pixels, reveal-on-scroll, shared events
  motion.js             smooth scroll (Lenis), 3D card tilt, scroll-linked 3D
  icons.jsx             inline SVG icons
  App.jsx               page layout (takes tradeKey: '' for home or an industry key)
  main.jsx              browser entry: hydrates the prerendered HTML
  entry-server.jsx      build entry: renders each page and builds its <head> (title, meta, JSON-LD)
  styles.css            the whole design system and layout (see DESIGN_SYSTEM.md)
  components/
    Chrome.jsx          Header, FloatingContact (WhatsApp + mobile quick bar), Consent
    Hero.jsx            StreetHero: the canvas street engine and the name-on-the-shop feature
    Services.jsx        Marquee, Services, Niche (industry pages), Industries
    Work.jsx            Shot (browser frame), Slider (shared), Work portfolio + project popup
    Pricing.jsx         price Finder, Pricing, Steps, Faq
    Footer.jsx          Social tiles, Contact form (with the 3D brand mark), Footer
    Split.jsx           splits a section title into words for the 3D reveal
scripts/prerender.mjs   writes index.html + one page per industry, inlines CSS, writes sitemap.xml, .br/.gz copies
public/
  street/fd-000..055.webp   street frames, 1280x720 (default)
  street/hd-000..055.webp   street frames, 1920x1080 (big / high-density screens)
  fonts/sora.woff2, fonts/jakarta.woff2   self-hosted variable fonts (latin)
  s-w|s-seo|s-ai|s-br.webp  service images;  hd.webp  contact background
  <client>.webp / <client>-640.webp       portfolio screenshots
  privacy.html, brief.html, robots.txt, favicons, logo.png, og-image.jpg
.env.example            optional settings (copy to .env; .env is git-ignored)
```

Files in `public/` that the new site no longer uses, and that can be deleted:
- `hero3d.min.js`, `three.module.min.js`, `RoomEnvironment.js`, `mark-3d.webp`, `marcom-site-update.zip`
- old fonts: `bricolage`, `figtree-*`, `manrope-*`, `sg-*`, `michroma`
- the `*.jpg` portfolio originals

## Tech stack

- **React 19**, written against React. Production builds swap in **Preact** (`preact/compat`, same API) to keep the JavaScript small; see `vite.config.js`. Build with full React using `REACT_RUNTIME=react npm run build`.
- **Vite 8.** Pages are prerendered with `renderToString`, then hydrated in the browser.
- Plain CSS with custom properties. No UI framework.
- **The street is not WebGL.** It's 56 pre-rendered frames drawn on a 2D `<canvas>` and scrubbed by scroll position.
- Hosted on **GitHub Pages**, deployed by `.github/workflows/deploy.yml` on every push to `main`.

### How the street hero works (`src/components/Hero.jsx`)

- **Frames.** Frames load coarse-to-fine (every 8th, then 4th, 2nd, 1st), 4 at a time, after the page's `load` event. Frame 0 loads straight away.
- **Before frames arrive.** A tiny blurred poster is inlined in the CSS so something shows instantly. It's tiny on purpose, so it never counts as the page's largest paint.
- **Drawing.** The camera position follows scroll with a 140 ms glide. Each draw shows one sharp frame panned with the camera, plus a short blend only at the frame swap.
- **Sharpness.** The canvas uses the screen's pixel density (capped at 2× and 2400 px wide). Screens that would upscale the 1280px frames by more than 1.25× get the 1920px `hd-` frames.
- **Light mode** (≤2 GB memory, ≤2 CPU cores, Save-Data or 2G): loads every 2nd frame and skips the blend.
- **Reduced motion:** a still street with the hero text. No scrubbing.
- **Pausing.** Animation stops when the street is off-screen (IntersectionObserver) or the tab is hidden.
- **Camera maths.** Everything is calibrated in 1280×720 frame units:
  - The `1.075` overscan, `19.3` and `37` constants come from the camera's movement in the render.
  - The empty shop's screen is at x 416–776, y 376–572 in the last frame.
- **Shop timing.** `STREET` in `data.jsx` holds the 6 shops in order, with the scroll progress (0–1) at which each is in front of the camera.

## How the forms and WhatsApp work

**Contact form** (`Contact` in `Footer.jsx`, logic in `useLeadForm` in `hooks.js`):

- **Fields:** name, business name, phone, email, service, message, plus a hidden honeypot field `_hp`.
- **Validation:** name is required, plus a **phone or an email**. Email format is checked, phone needs at least 7 digits, and the message is capped at 1,500 characters.
- **Spam protection:** if the honeypot is filled, or the form is sent less than 2.5 s after the page loaded, the visitor sees "sent" but nothing is sent.
- **Sending:** a `POST` (`mode: 'no-cors'`, URL-encoded) to the Google Apps Script web app in `SITE.leadsUrl` (`src/data.jsx`). You can override it with `VITE_LEADS_URL` in `.env`.
- **Fields sent**, the same as every earlier version of the site:
  - `name`, `email`, `phone`, `form` (= `Contact`), `page` (the URL)
  - `msg` = `[service] Business: <biz>. Page: <industry or home>. <message>` plus `(Ad: utm_source=…, gclid=…)` when the visitor came from an ad
- **States:** sending (spinner, button disabled), sent (thank-you panel with "Continue on WhatsApp"), error (network failure or 10 s timeout, with a "send it on WhatsApp instead" link).
- `no-cors` means the browser can't read the script's reply, so a request that reaches Google counts as sent.
- **Recipient:** every enquiry must reach **sales@marcomgrowth.com**. The address is set inside the Apps Script, not in this repo.
- **Prefill:** pricing cards, the price finder and the street sign can fill the form through `pickService()` and the `biz` event in `hooks.js`.

**WhatsApp:** +1 (214) 896-4237 (`SITE.whatsapp`).
- Every button uses `waHello(noun)`, for example "Hi Marcom Growth, I want a website for my locksmith business."
- The price finder sends the chosen plan and price.
- After a form is sent, "Continue on WhatsApp" carries the visitor's details.

**Phone:** +1 (281) 805-2090. **Email:** sales@marcomgrowth.com.

**Analytics:** set `VITE_GA4`, `VITE_GOOGLE_ADS` + `VITE_GOOGLE_ADS_LABEL`, `VITE_META_PIXEL`, `VITE_TIKTOK` in `.env`. The site then records:
- `generate_lead`, plus a Google Ads conversion, Meta `Lead` and TikTok `SubmitForm`
- `contact_click` (call/WhatsApp), `plan_chosen`, `name_on_street`

## Run, build and deploy

```bash
npm install            # Node 20+
npm run dev            # local dev server (http://localhost:5173, ?trade=locksmith previews an industry page)
npm run build          # dist/: 9 prerendered pages, inlined CSS, sitemap.xml, .br/.gz copies
npm run preview        # serve dist/ locally
```

**Deploying:** push to `main`. GitHub Actions runs `npm ci && npm run build` and publishes `dist/` to Pages (Settings → Pages → Source: GitHub Actions).

**Adding an industry page:** add an entry to `TRADES` in `src/data.jsx`. The build creates the page and adds it to the sitemap, the industries grid and the footer.

## Quality bar (checked for this version)

**Lighthouse** (median of 3 runs, local build):

| | Performance | Accessibility | Best practices | SEO |
| --- | --- | --- | --- | --- |
| Mobile | 92 | 100 | 100 | 100 |
| Desktop | 100 | 100 | 100 | 100 |

- No sideways scrolling at 360, 390, 820 or 1440 px wide.
- Layout shift: 0.
- JavaScript: about 76 KB (about 28 KB gzipped), plus the smooth-scroll chunk (about 6.5 KB gzipped) loaded after the page. CSS is inlined; the homepage HTML is about 17 KB gzipped.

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
  - Never put `backdrop-filter` over the moving street canvas.
- **Content lives in `src/data.jsx`.** Never invent testimonials, numbers, guarantees or offers. Keep prices in USD and in sync with the real offer.
- **Update this file and `DESIGN_SYSTEM.md` whenever the design, structure, forms or deploy process change.**
