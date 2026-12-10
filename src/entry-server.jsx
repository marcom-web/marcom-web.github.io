import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App.jsx';
import { FAQ } from './data.jsx';

export function render() {
  return renderToString(<StrictMode><App /></StrictMode>);
}

// structured data for the FAQ section, built from the same content the page shows
export const faqJsonLd = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
});
