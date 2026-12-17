import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App.jsx';
import { FAQ, SITE, TRADES } from './data.jsx';

/** Every page the build writes: '' = index.html, otherwise <key>.html */
export { SITE };
export const PAGES = ['', ...Object.keys(TRADES)];

export function render(tradeKey) {
  return renderToString(<StrictMode><App tradeKey={tradeKey} /></StrictMode>);
}

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

/** Title, description, canonical and structured data for one page. */
export function head(tradeKey) {
  const t = TRADES[tradeKey];
  const url = SITE.url + (t ? tradeKey + '.html' : '');
  const title = t ? `${t.title} | Marcom Growth` : 'Marcom Growth | Websites, SEO and AI for local businesses';
  const desc = t
    ? `${t.title} from $250. ${t.sub} Plus SEO, AI automation and branding from Marcom Growth.`
    : 'Websites from $250, plus SEO, AI automation and branding for service businesses. 23 live client sites across the US, Canada, the UK and Australia.';
  const ld = [{
    '@context': 'https://schema.org', '@type': 'ProfessionalService', name: 'Marcom Growth', url: SITE.url,
    logo: SITE.url + 'images/logo.png', image: SITE.url + 'images/og-image.jpg', telephone: '+1-281-805-2090', email: SITE.email,
    address: { '@type': 'PostalAddress', addressLocality: 'Richmond', addressRegion: 'TX', addressCountry: 'US' },
    areaServed: ['US', 'CA', 'GB', 'AU'], sameAs: [SITE.web, SITE.instagram, SITE.facebook], priceRange: 'From $250',
  }, {
    '@context': 'https://schema.org', '@type': 'WebSite', name: 'Marcom Growth', url: SITE.url,
  }, {
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
  }];
  return [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(desc)}">`,
    `<link rel="canonical" href="${url}">`,
    `<meta property="og:type" content="website">`,
    `<meta property="og:locale" content="en_US">`,
    `<meta property="og:url" content="${url}">`,
    `<meta property="og:site_name" content="Marcom Growth">`,
    `<meta property="og:title" content="${esc(title)}">`,
    `<meta property="og:description" content="${esc(desc)}">`,
    `<meta property="og:image" content="${SITE.url}images/og-image.jpg">`,
    `<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    `<meta name="twitter:title" content="${esc(title)}">`,
    `<meta name="twitter:description" content="${esc(desc)}">`,
    `<meta name="twitter:image" content="${SITE.url}images/og-image.jpg">`,
    ...ld.map((j) => `<script type="application/ld+json">${JSON.stringify(j)}</script>`),
  ].join('\n');
}
