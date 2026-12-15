# Marcom Growth design system

The site uses a dark, high-contrast design with one warm brand color, used sparingly.
- **Orange** is reserved for actions and highlights.
- The **red→amber gradient** appears only as an accent: the gradient headline words, the industries marquee and the street route line.
- **Never use the gradient on buttons.**

Every token below is a CSS custom property at the top of `src/styles.css`.

## Colors

### Dark surfaces (most of the site)

| Token | Hex | Use |
| --- | --- | --- |
| `--bg` | `#0B0B0C` | page background |
| `--bg-2` | `#111113` | alternate section background (pricing, industry block) |
| `--surface` | `#161618` | cards, form card, finder, tabs track |
| `--surface-2` | `#1E1E21` | hover state of cards, consent bar, mobile quick bar |
| `--line` | `rgba(255,255,255,.09)` | hairline borders |
| `--line-2` | `rgba(255,255,255,.16)` | input and secondary-button borders |
| `--text` | `#F6F5F3` | main text |
| `--muted` | `#A3A3AB` | body copy on dark, secondary text |
| `--dim` | `#8B8B94` | captions, struck-through prices |

### Brand

| Token | Hex | Use |
| --- | --- | --- |
| `--brand` | `#F2561F` | accent: active dots, focus ring, selected route stop, tick icons (via `--brand-soft`) |
| `--brand-fill` | `#CC3D0C` | **fill behind white text**: primary buttons, selected tab, current industry, quick-bar CTA (4.95:1 contrast) |
| `--brand-hover` | `#B83409` | primary button hover |
| `--brand-press` | `#A32E08` | primary button pressed |
| `--brand-soft` | `rgba(242,86,31,.16)` | tick circles, "Save X%" badge, focus halo on inputs |
| `--brand-ink` | `#FF8A5C` | orange text on dark (eyebrows, numbers, icons) |
| `--red` | `#ED1C24` | gradient start |
| `--amber` | `#FFB547` | gradient end, "Your spot" route stop |
| `--grad` | `linear-gradient(95deg,#ED1C24 0%,#F25A22 38%,#F47B20 66%,#FFB547 100%)` | accent only (see above) |

### Light surfaces (portfolio section, project popup)

| Token | Hex |
| --- | --- |
| `--paper` | `#F7F6F3` |
| `--paper-2` | `#EFEDE8` |
| `--ink` | `#0D0D0D` |
| `--ink-2` | `#4B4B52` |

Orange text on paper uses `#C2410C`.

### Status and channels

| Token | Hex |
| --- | --- |
| `--ok` | `#22C55E` |
| `--bad` | `#F87171` (form errors) |
| `--wa` | `#1FA855` (floating WhatsApp button) |

**Social tiles:** WhatsApp `#128C4A`, Instagram `linear-gradient(135deg,#6A35C9,#D02A6D 55%,#E0541F)`, Facebook `#1A5FD0`.

**Portfolio industry colors** (`CATS` in `data.jsx`), used for the industry tags:

| Industry | Hex |
| --- | --- |
| Cleaning | `#3BA7FF` |
| Trades | `#F47B20` |
| Property | `#8C6BFF` |
| Events | `#FF4FA3` |
| Health | `#21C47B` |
| Professional | `#2D6BFF` |
| Stores | `#ED1C24` |

**Contrast rule:** body text must reach at least 4.5:1, large headings at least 3:1. White text never sits on `--brand` (3.4:1): always use `--brand-fill`.

## Fonts

| Role | Font | File | Weights used |
| --- | --- | --- | --- |
| Headings, prices, numbers | **Sora** (variable) | `/fonts/sora.woff2` (34 KB) | 600, 700 |
| Body, buttons, forms | **Plus Jakarta Sans** (variable) | `/fonts/jakarta.woff2` (27 KB) | 400, 500, 600 |

- Both are self-hosted latin subsets, preloaded in `index.html`, with `font-display: swap`.
- Arial-based fallbacks (`Sora Fallback`, `Jakarta Fallback`) are tuned with `size-adjust` so text doesn't jump when the web fonts load.
- Font stacks: `--font-head` and `--font-body`.

## Typography scale

| Token | Size | Used for |
| --- | --- | --- |
| `--fs-h1` | `clamp(38px, 5.4vw, 80px)`, weight 700, letter-spacing −0.035em, line-height 1.04 | street hero headline |
| `--fs-h2` | `clamp(30px, 3.6vw, 48px)`, weight 600, −0.025em, line-height 1.1 | section titles |
| `--fs-h3` | `clamp(22px, 2vw, 28px)` | sub-titles |
| `--fs-h4` | `clamp(20px, 1.6vw, 22px)` | card titles, plan names |
| `--fs-lg` | 20px | |
| `--fs-md` | 18px | section intros, FAQ questions, card names |
| `--fs-base` | 16px, line-height 1.6 | body |
| `--fs-sm` | 14px | eyebrows, chips, captions, form labels |
| `--fs-xs` | 13px | legal, the smallest text allowed |

Service titles use `clamp(28px, 3.2vw, 44px)`, and prices use Sora 700 at `clamp(38px, 3.6vw, 48px)` with −0.04em letter-spacing.

Headings use `text-wrap: balance` and paragraphs use `text-wrap: pretty`. **Eyebrows** sit above section titles: sentence case, 14px, weight 600, `--brand-ink`.

## Spacing system

The base unit is **4px**. Common steps: 4, 6, 8, 10, 12, 14, 16, 20, 24, 28, 32, 40, 48, 56, 64, 72, 96, 120.

| Token | Value |
| --- | --- |
| `--gap` | `clamp(16px, 2vw, 24px)`: grid and slider gaps |
| `--sec` | `clamp(72px, 9vw, 120px)`: vertical padding of every section (`.sec`) |
| `--pad` | `clamp(16px, 4vw, 32px)`: page side padding |
| `--w` | 1200px content width (1320px from 1600px screens) |
| Section header (`.head`) | max 760px wide, `clamp(32px, 4vw, 56px)` space below |

## Radius and shadow

| Token | Value | Use |
| --- | --- | --- |
| `--r-sm` | 10px | small buttons, nav links |
| `--r` | 12px | inputs (buttons are pills, 999px) |
| `--r-md` | 16px | screenshots |
| `--r-lg` | 20px | cards, plans, industry tiles |
| `--r-xl` | 28px | big panels, images, finder, form card, popup, portfolio section corners |
| `999px` | | chips, pills, dots |

`--shadow` is `0 1px 0 rgba(255,255,255,.04) inset, 0 18px 40px -24px rgba(0,0,0,.8)`: a hairline highlight plus a soft drop. Use it on raised cards only.

## Button styles

Base `.btn`: a **pill** (999px radius), 48px tall, 22px side padding, Plus Jakarta Sans 600 at 15px. Each button ends in a **round arrow badge** (36px, drawn by `::after`; buttons that already contain an icon, a spinner, ghost buttons and cookie buttons have none).

**Hover animation** (mouse/trackpad only, `@media (hover:hover)`):
- a fill **wipes across from the left** (`::before`, `scaleX` 0→1, 0.5s `cubic-bezier(.86,0,.07,1)`) and leaves to the right when the pointer goes
- the text color changes to stay readable on the fill
- the arrow badge **turns 45°** to point forward and swaps colors
- press: `scale(.97)`

| Class | Rest | Hover fill | Arrow badge (rest → hover) |
| --- | --- | --- | --- |
| `.btn` (primary) | solid `--brand-fill`, white text, orange shadow | white, ink text | white with orange arrow → `--brand-fill` with white arrow |
| `.btn-secondary` | transparent, 1px `--line-2` border | `--brand-fill`, white text | `--brand-fill` with white arrow → white with orange arrow |
| `.btn-light` | white, ink text (hero WhatsApp CTA) | `--brand-fill`, white text | as secondary |
| `.btn-ghost` | no border or fill (cookie Decline) | `rgba(255,255,255,.08)` | none |

The colors are set per variant with `--wipe`, `--on-wipe`, `--ic-bg`, `--ic`, `--ic-bg-h`, `--ic-h`. The gradient is still never used on buttons.

- Sizes: `.btn-lg` is 56px / 28px padding / 16px text / 42px badge, `.btn-sm` is 40px / 16px / 14px / 30px badge, and `.btn-block` is full width with the label on the left and the badge on the right.
- **Focus:** a 2px `--brand` ring with a 3px gap (`box-shadow`), shown on keyboard focus only.
- **Disabled:** 60% opacity with a progress cursor (the form while sending, which also shows a spinner).
- On light surfaces, secondary buttons switch to ink text and an `rgba(13,13,13,.2)` border.
- Use one primary button per group, and the secondary style for the alternative.

## Card styles

| Card | Classes and style |
| --- | --- |
| Feature card | `.card`: `--surface`, 1px `--line`, `--r-lg`, `clamp(22px, 2.4vw, 32px)` padding, `--shadow`. A Sora number (`.num`) in `--brand-ink` on top. Used for the industry "needs" block and steps. |
| Plan card | `.plan`: same surface, 28px padding, plan name, tagline, `.price` (big price, struck regular price, "Save X%" pill), a full-width primary button, then `.ticks` |
| Portfolio card | `.wcard`: white card on paper, 10px inner padding, a `.shot` screenshot in a browser frame (three dots), an industry `.tag`, then name, location and a round `.go` arrow. Hover lifts 4px with a soft shadow, and the arrow turns ink. |
| Industry tile | `.ind`: surface tile, 148px tall, title plus "→" link text. The current industry is filled `--brand-fill`. |
| Social tile | `.tile`: solid brand-color panel, `--r-xl`, icon, name and handle |
| Finder | `.finder`: two-column panel. The result (`.finder-result`) sits on `--bg` with a `--line-2` border. |
| Ticks list | `.ticks`: 18px `--brand-soft` circle with an orange check, then muted text |

## Layout rules

- Content sits in `.wrap` (max `--w` plus side padding). Sections use `.sec` vertical padding and an optional `.head` (eyebrow, h2, intro).
- **Section rhythm:**
  - street hero (dark)
  - marquee
  - [industry block]
  - services (alternating image/text rows)
  - portfolio (light paper section with rounded top corners)
  - industries
  - pricing (`--bg-2`)
  - steps, FAQ, social, contact (photo background, dark overlay)
  - footer
- Grids always use `minmax(0, 1fr)` columns so nothing overflows. `html, body { overflow-x: clip }` guards against sideways scrolling.
- Images always have `width`/`height` (or `aspect-ratio`). Everything below the first screen is `loading="lazy"`.
- The header is transparent over the street and turns solid (`rgba(11,11,12,.94)`) once the street is passed. It doesn't use `backdrop-filter`.

## Responsive breakpoints

| Width | Changes |
| --- | --- |
| > 1080px | full layout: 3-card sliders, 4-column grids |
| ≤ 1080px | sliders show 2 cards; feature and step grids 2 columns; industries 3 columns |
| ≤ 860px | see below |
| ≤ 640px | sliders show 1 card plus a 14% peek of the next (swipe); dots hidden (arrows stay); single-column cards and form; full-width hero buttons; tabs fill the width |
| ≤ 380px | industries 1 column; footer 1 column |
| ≥ 1600px | content width 1320px |

At ≤ 860px:
- **Header:** 64px tall with a hamburger menu that opens a full-width panel.
- **Street:** 520vh tall. Route labels hidden except "Your spot". The scroll hint is hidden.
- **Layout:** services, finder, FAQ and contact stack into one column. Social tiles become rows.
- **Contact:** the floating WhatsApp button is replaced by the bottom Call / WhatsApp / Free quote bar, and the page gets 76px bottom padding.

Checked at 360, 390, 820 and 1440px: no horizontal scroll.

## Animations

All animations use `--ease: cubic-bezier(.2,.7,.2,1)` and are switched off under `prefers-reduced-motion`.

| What | How |
| --- | --- |
| Smooth scroll | mouse-wheel scrolling glides to a stop over 1.35s (expo-out) using **Lenis** (`useSmoothScroll` in `src/motion.js`). It keeps native scrolling, so sticky elements and scroll events still work. Loaded after the page's `load` event; touch screens keep native scrolling; off for reduced motion. Popups call `smooth.stop()` / `smooth.start()`, and scrollable popup content has `data-lenis-prevent`. |
| Street hero | canvas frames follow scroll with a 140ms glide (50ms while smooth scroll is running), with a short smoothstep blend at each frame swap. Paused off-screen and in hidden tabs. Light mode on slow devices; a still image for reduced motion. |
| Hero overlays | headline fades out over the first 10% of the street; the shop caption shows between 10–82%; the end card fades and slides in after 88% |
| Reveal on scroll | `.rv` elements rise 28px (`translate`) and fade in over 0.8s, once (IntersectionObserver) |
| Section titles (3D) | `<Split>` (`components/Split.jsx`) wraps each word; when the title's `.rv` parent comes in, the words flip up from `rotateX(-85deg)` one after another (55ms apart). Screen readers read the plain sentence. |
| Buttons | fill wipe and rotating arrow badge (see Button styles), `scale(.97)` on press |
| Cards (3D tilt) | `.tilt` cards (portfolio, plans, industries, steps, social tiles) lean towards the pointer, max 7°, lift 6px, with a soft light following the cursor (`useTilt`). Mouse/trackpad only. |
| Services images (3D) | `[data-s3d]`: each image tips up from a 24° backwards lean and grows from 0.86 to full size as it scrolls in; the photo drifts inside its frame (parallax). `useScroll3D` sets `--p` and `--q`. |
| Brand mark (3D) | contact section: the chevron mark built from 10 stacked layers, turned by scroll and floating gently (6s loop) |
| Marquee | 40s linear loop, rotated −1° |
| Finder result | 0.35s pop (fade plus 8px rise) |
| Slider | native smooth scroll with snap; dots stretch from 8px to 26px |
| FAQ | "+" rotates 45° when open |
| Modal | fade plus a 12px rise and 0.98 scale |

## Component library

| Component | File | Notes |
| --- | --- | --- |
| `Header` | Chrome.jsx | logo, 4 nav links, "Get a free quote"; mobile menu (Esc closes) |
| `FloatingContact` | Chrome.jsx | WhatsApp circle (desktop), quick bar (mobile) |
| `Consent` | Chrome.jsx | only rendered when pixel IDs exist |
| `StreetHero` | Hero.jsx | props: `trade` (optional) |
| `Marquee`, `Services`, `Niche`, `Industries` | Services.jsx | `Niche` only on industry pages |
| `Shot` | Work.jsx | screenshot in a browser frame (`img` base name, `alt`, `sizes`, `lazy`) |
| `Slider` | Work.jsx | scroll-snap track with arrows, dots and arrow keys. Props: `label`, `className` (sets `--cols` per breakpoint), `resetKey` (scrolls back to the start when it changes). Children are the slides. |
| `Work` + `ProjectModal` | Work.jsx | filters (`.chips`), slider, accessible dialog (focus trap, Esc, click outside) |
| `Finder`, `Pricing`, `Steps`, `Faq` | Pricing.jsx | `Pricing` tabs use the arrow-key tab pattern |
| `Social`, `Contact`, `Footer` | Footer.jsx | `Contact` uses `useLeadForm` |
| `Split` | Split.jsx | wrap a plain-text section title: `<h2><Split>Title</Split></h2>`, inside a `.rv` block |
| `Mark3D` | Footer.jsx | the 3D brand mark in the contact intro |
| Motion hooks | motion.js | `useSmoothScroll`, `useTilt`, `useScroll3D`, and `smooth` (stop/start) |
| Primitives (CSS) | styles.css | `.btn*`, `.chip`, `.tabs`, `.card`, `.ticks`, `.tag`, `.head`, `.eyebrow`, `.ctas`, `.small`, `.tilt`, `[data-s3d]` |

## UI/UX guidelines

- **One clear action per screen.** Primary = start a quote. Secondary = WhatsApp or see prices. Every section ends within one tap of the quote form or WhatsApp.
- **Write like the customer talks.** Short sentences, sentence-case headings and labels, no jargon, no exclamation-mark hype. Numbers and prices must be real.
- **Touch targets** are at least 44×44px. Inputs are 52px tall with 16px text, so iOS doesn't zoom.
- **Forms** ask for the minimum (name plus phone or email). Errors say what to fix in plain words, sit next to the button, and focus the field. Success always offers WhatsApp.
- **Accessibility:**
  - visible keyboard focus everywhere and a skip link
  - landmarks (`header`, `nav`, `main`, `footer`)
  - `aria-pressed` on filter chips, the `role="tab"` pattern on tabs, `aria-live` on finder results and form messages
  - alt text on every meaningful image; decorative elements `aria-hidden`
- **Motion** supports the story (the street) and never blocks reading. Respect reduced motion.
- **Speed** is part of the design. No layout shift, the hero text paints first, heavy media loads after.

## Instructions for Future AI Modifications

- **Use only the existing colors, fonts and components.** Take colors from the tokens above, and type from Sora and Plus Jakarta Sans at the listed sizes. Build with the existing primitives (`.btn` variants, `.card`, `.chip`, `.tabs`, `Slider`, `Shot`, `.head`). Never use the gradient on buttons, and never put white text on `--brand` (use `--brand-fill`).
- **Never change the form recipient (sales@marcomgrowth.com) or the WhatsApp setup unless asked.** Leave `SITE.leadsUrl`, the field names sent (`name`, `email`, `phone`, `msg`, `form`, `page`), the honeypot, `SITE.whatsapp` and `waHello()` / `waLink()` as they are.
- **Keep the speed and responsiveness standards:**
  - Lighthouse 90+ on mobile and desktop, CLS 0, no horizontal scroll from 360px.
  - 44px touch targets, 4.5:1 text contrast.
  - Lazy-load below-the-fold images.
  - No `backdrop-filter` over the street canvas, and no large preloaded images in the hero.
  - Nothing that makes the page scroll on load (check `scroll-padding` on any new scroll-snap container).
  - No new libraries for small effects.
- **Update this file and `PROJECT_CONTEXT.md` whenever the design changes:** new tokens, components, breakpoints or animations.
