# Marcom Growth design system

The site follows the marcomgrowth.com brand: deep navy surfaces, one warm red, bold Montserrat headings and clean Roboto text.
- **Red** is reserved for actions, highlights and the globe's light (arcs, pins, the timeline line).
- The **red gradient** appears only as an accent: gradient headline words, the marquee, the progress bar, the scrollbar thumb and the timeline line.
- **Never use the gradient on buttons.**

Every token below is a CSS custom property at the top of `src/styles.css`.

## Colors

### Surfaces

| Token | Hex | Use |
| --- | --- | --- |
| `--bg` | `#0B1117` | page background, globe stage |
| `--bg-2` | `#0E151C` | timeline dots, alternate panels |
| `--surface` | `#131D27` | cards, tiles, plans, picker, popup |
| `--surface-2` | `#1A2632` | hover states, consent bar, close button |
| `--line` | `rgba(255,255,255,.08)` | hairline borders |
| `--line-2` | `rgba(255,255,255,.16)` | inputs, secondary buttons, browser frames |
| `--text` | `#FBFAFA` | main text |
| `--muted` | `#AEB6BF` | body copy, secondary text |
| `--dim` | `#8A939D` | captions, struck-through prices |

Browser-frame bars use `#18232F`; screenshot wells use `#0E1620`.

### Brand

| Token | Hex | Use |
| --- | --- | --- |
| `--brand` | `#FF493B` | accent: active nav underline, focus ring, pins, outlines of the recommended plan |
| `--brand-fill` | `#DC3226` | **fill behind white text**: primary buttons, selected tab and chips, chat bubbles, badges (4.6:1) |
| `--brand-hover` / `--brand-press` | `#C42A1F` / `#AE2419` | button states |
| `--brand-soft` | `rgba(255,73,59,.15)` | tick circles, "Save X%" badge |
| `--brand-ink` | `#FF795B` | red text on dark: eyebrows, cities, links |
| `--red` / `--amber` | `#E8170F` / `#FF9A5B` | gradient ends |
| `--grad` | `linear-gradient(95deg,#E8170F 0%,#FF493B 45%,#FF795B 100%)` | accent only (see above) |

### Status and channels

| Token | Hex |
| --- | --- |
| `--ok` | `#22C55E` |
| `--bad` | `#F87171` (form errors) |
| `--wa` | `#1FA855` (floating WhatsApp button) |

`--paper`, `--paper-2`, `--ink`, `--ink-2` still exist for the white "light" button text; no section uses a light surface any more.

**Portfolio industry colors** (`CATS` in `data.jsx`) tint the industry tag in the project popup.

**Contrast rule:** body text at least 4.5:1, large headings at least 3:1. White text never sits on `--brand` (3.3:1): always use `--brand-fill`.

## Fonts

| Role | Font | File | Weights used |
| --- | --- | --- | --- |
| Headings, prices, numbers, nav (phone menu), marquee, FAQ questions | **Montserrat** (variable) | `/fonts/montserrat.woff2` (38 KB) | 600, 700, 800 |
| Body, buttons, forms, labels, nav (desktop) | **Roboto** (variable) | `/fonts/roboto.woff2` (43 KB) | 400, 500, 600, 700 |

- Both are self-hosted latin subsets copied from `@fontsource-variable/montserrat` and `@fontsource-variable/roboto`, preloaded in `index.html`, with `font-display: swap`. No Google Fonts requests.
- Arial-based fallbacks (`Montserrat Fallback`, `Roboto Fallback`) are tuned with `size-adjust` so text barely moves when the fonts load.
- Font stacks: `--font-head` and `--font-body`. `privacy.html` and `brief.html` use the same two files.

## Typography scale

| Token | Size | Used for |
| --- | --- | --- |
| `--fs-h1` | `clamp(32px, 4.4vw, 64px)`, line-height 1.12 | hero headline |
| `--fs-h2` | `clamp(26px, 3vw, 42px)` | section titles |
| `--fs-h3` | `clamp(20px, 1.8vw, 26px)` | sub-titles |
| `--fs-h4` | `clamp(17px, 1.4vw, 19px)` | card titles, plan names |
| `--fs-md` | 18px | intros, FAQ questions |
| `--fs-base` | 16px, line-height 1.6 | body |
| `--fs-sm` / `--fs-xs` | 14px / 13px | captions, labels, legal |

Headings: Montserrat 700, letter-spacing −0.02em, `text-wrap: balance`. Prices: Montserrat 800 at `clamp(32px, 3vw, 42px)`.

**Eyebrows** sit above section titles: uppercase, 12.5px, Roboto 600, 0.22em tracking, `--brand`, with a short red line before them. The eyebrow is the section's name and must match its nav label (Our work, What we do, Pricing, How it works, FAQ). The hero has no eyebrow.

## Spacing, radius and shadow

- Base unit 4px. `--gap` `clamp(16px, 2vw, 24px)`, `--sec` `clamp(72px, 9vw, 120px)`, `--pad` `clamp(16px, 4vw, 32px)`, `--w` 1200px (1320px from 1600px screens).
- Radii: `--r-sm` 10px, `--r` 12px (inputs), `--r-md` 16px (screenshots), `--r-lg` 20px (cards, plans, picker), `--r-xl` 28px (bento tiles, popup, form card). Buttons, chips and pills are 999px.
- `--shadow`: hairline highlight plus a soft drop, raised cards only.

## Button styles

Base `.btn`: a **pill**, 48px tall, Roboto 600 at 15px, ending in a **round arrow badge** (36px, `::after`). Buttons that contain an icon, a spinner, ghost buttons, cookie buttons and the popup's Close have no badge.

**Hover** (mouse only): a fill **wipes across from the left** (`::before`, 0.9s `cubic-bezier(.77,0,.18,1)`), the text recolors (0.6s), and the arrow badge **turns 45°** (0.9s). Press: `scale(.97)`.

| Class | Rest | Hover fill |
| --- | --- | --- |
| `.btn` | solid `--brand-fill`, white text | white, ink text |
| `.btn-secondary` | transparent, `--line-2` border | `--brand-fill`, white text |
| `.btn-light` | white, ink text | `--brand-fill`, white text |
| `.btn-ghost` | no border or fill | `rgba(255,255,255,.08)` |

Sizes `.btn-lg`, `.btn-sm`, `.btn-block`. Focus: 2px `--brand` ring with a 3px gap. Use one primary button per group.

## Navigation

- Desktop links: Roboto 500, 15px, 72% white. Hover and the **current section** get white text and a 2px `--brand` underline that slides in (0.45s). The current section is the last nav target whose top has passed 40% of the screen; it clears at the contact section.
- Phone menu: full-width panel, Montserrat 700 at 22px; the current section is `--brand-ink`.
- The header is transparent over the globe and turns solid once the story is passed. No `backdrop-filter`.

## Card and section styles

| Element | Style |
| --- | --- |
| Globe card | `.sg-card`: screenshot plus a meta row (name, city in `--brand-ink`), positioned by `story.js`. Opens the project popup. |
| Slider card | `.acard`: screenshot (16:10), name, location, round `.go` arrow (hidden on phones). Opens the project popup. |
| Project popup | `.modal-card`: dark surface, `--r-xl`, red glow; `.pv` browser frame with the site's address and a large preview; tags, name, location, description, a details list and "Visit the website". Phones stack it. |
| Bento tile | `.bt` (`.bt-web` spans 2 rows, `.bt-br` spans 2 columns): `--surface`, `--r-xl`, a visual (`.bv-*`) and text with a red link. |
| Plan card | `.plan`: name, tagline, `.price`, full-width primary button, `.ticks`. `.plan.rec` adds a `--brand` outline, glow and a "Recommended for you" tab. |
| Plan picker | `.picker`: one slim panel with two chip groups and a live result line. |
| Timeline | `.tl`: 5 columns (one column on ≤ 860px) with `.tl-dot` circles on a line. |
| Footer socials | `.socials`: 40px round outline icons; hover fills `--brand-fill`. |
| Ticks list | `.ticks`: `--brand-soft` circle with a red check, then muted text |

## Layout rules

- **Section order:** globe story (hero → US → cities → "Our work" grid) → More of our work → marquee → [industry block] → What we do → Pricing → How it works → FAQ → Contact → footer.
- Content sits in `.wrap`. Sections use `.sec` padding and an optional `.head` (eyebrow, h2, intro).
- Grids use `minmax(0, 1fr)`; `html, body { overflow-x: clip }` guards against sideways scrolling.
- Images always have `width`/`height` (or `aspect-ratio`). Everything below the first screen is lazy.

## Responsive breakpoints

| Width | Changes |
| --- | --- |
| > 1080px | full layout; "More of our work" shows 5 cards |
| ≤ 1080px | sliders show fewer cards (3 in "More of our work") |
| ≤ 860px | hamburger menu; bento 2 columns; vertical timeline; stacked FAQ and contact; popup stacks; WhatsApp circle replaced by the Call / WhatsApp / Free quote bar |
| ≤ 700px | globe story phone layout: 340vh, city list hidden, cards 2×4 |
| ≤ 640px | bento 1 column; "More of our work" 2 cards plus a peek; full-width hero buttons |
| ≥ 1600px | content width 1320px |

Height ≤ 760px on desktop hides the city list so the stage fits.

## Animations

All use `--ease: cubic-bezier(.2,.7,.2,1)` unless noted, and are switched off under `prefers-reduced-motion`.

| What | How |
| --- | --- |
| Smooth scroll | Lenis wheel smoothing (`useSmoothScroll`), loaded after `load`; touch keeps native scroll. Popups call `smooth.stop()` / `smooth.start()`. |
| Globe story | see PROJECT_CONTEXT.md → How the globe story works |
| Reveal on scroll | `.rv` rises and fades in once; items entering together stagger by 90ms (`--rd`) |
| Section titles (3D) | `<Split>` words flip up one after another |
| Buttons | slow fill wipe and rotating arrow badge (see Button styles) |
| Cards (3D tilt) | `.tilt` leans towards the pointer, mouse only |
| Bento visuals | website tile cycles 3 screenshots (12s); "Your business" climbs to the top; chat bubbles appear one by one; the brand mark bobs |
| Plan picker | the recommended plan gets its outline and badge (0.4s pop), and the slider glides to it |
| Timeline | `--f` from `useScroll3D` scales the red line; each step's `--on` lights its dot and text |
| Nav | underline slides in on hover and for the current section |
| Progress bar / scrollbar | CSS `animation-timeline: scroll(root)` bar; gradient scrollbar thumb |
| Marquee | 40s linear loop |
| Popup | fade, 24px rise and 0.96 → 1 scale (0.45s) |

## Component library

| Component | File | Notes |
| --- | --- | --- |
| `Header` | Chrome.jsx | logo, 5 nav links with current-section highlight, "Get a free quote" |
| `FloatingContact`, `Consent` | Chrome.jsx | WhatsApp circle / phone quick bar; consent only with pixel IDs |
| `GlobeHero` | Story.jsx | props: `trade` (optional, changes the headline) |
| `Abroad` | Abroad.jsx | "More of our work" slider |
| `Marquee`, `Services`, `Niche` | Services.jsx | `Niche` only on industry pages |
| `Slider` | Work.jsx | scroll-snap track with arrows, dots and arrow keys (`label`, `className`, `resetKey`) |
| `ProjectHost` | Work.jsx | the single project popup; open with `openProject(index into WORK)` from `hooks.js` |
| `Pricing`, `Steps`, `Faq` | Pricing.jsx | `Pricing` includes the plan picker and arrow-key tabs |
| `Contact`, `Footer` | Footer.jsx | `Contact` uses `useLeadForm`; `Footer` holds the social icons |
| `Split` | Split.jsx | `<h2><Split>Title</Split></h2>` inside a `.rv` block |
| Motion hooks | motion.js | `useSmoothScroll`, `useTilt`, `useScroll3D`, `smooth` |
| Primitives (CSS) | styles.css | `.btn*`, `.chip`, `.tabs`, `.card`, `.ticks`, `.tag`, `.head`, `.eyebrow`, `.ctas`, `.small`, `.tilt`, `[data-s3d]` |

## UI/UX guidelines

- **One clear action per screen.** Primary = start a quote. Secondary = WhatsApp or see prices.
- **Write like the customer talks.** Short sentences, sentence-case headings, no hype. Numbers and prices must be real.
- **Touch targets** at least 44×44px; inputs 52px tall with 16px text.
- **Forms** ask for the minimum: name and email are required, phone is optional. Success always offers WhatsApp.
- **Accessibility:** visible keyboard focus, skip link, landmarks, `aria-pressed` chips, tab pattern on pricing tabs, `aria-live` on the picker result and form messages, `aria-current` on the active nav link, a focus-trapped popup (Esc and click outside close it).
- **Motion** supports the story and never blocks reading.
- **Speed** is part of the design: no layout shift, hero text paints first, three.js and images load after.

## Instructions for Future AI Modifications

- **Use only the existing colors, fonts and components.** Colors from the tokens above; type from Montserrat (headings) and Roboto (body) at the listed sizes. Build with the existing primitives (`.btn` variants, `.card`, `.chip`, `.tabs`, `Slider`, `.head`, the project popup via `openProject`). Never use the gradient on buttons, and never put white text on `--brand` (use `--brand-fill`).
- **Keep nav labels and section eyebrows identical.** If a section is renamed, update `NAV` in `Chrome.jsx` too.
- **Never change the form recipient (sales@marcomgrowth.com) or the WhatsApp setup unless asked.** Leave `SITE.leadsUrl`, the field names sent (`name`, `email`, `phone`, `msg`, `form`, `page`), the honeypot, `SITE.whatsapp` and `waHello()` / `waLink()` as they are.
- **Keep the speed and responsiveness standards:**
  - Lighthouse 90+ on desktop (mobile is currently below; don't make it worse), CLS 0, no horizontal scroll from 360px.
  - 44px touch targets, 4.5:1 text contrast, lazy-load below-the-fold images.
  - No `backdrop-filter` over the globe canvas, and no large preloaded images in the hero.
  - Nothing that makes the page scroll on load (check `scroll-padding` on any new scroll-snap container).
  - No new libraries for small effects; three.js stays lazy.
- **Update this file and `PROJECT_CONTEXT.md` whenever the design changes:** new tokens, components, breakpoints or animations.
