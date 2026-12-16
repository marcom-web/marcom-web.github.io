import { TRADES } from './data.jsx';
import { useContactClicks, useReveal } from './hooks.js';
import { useScroll3D, useSmoothScroll, useTilt } from './motion.js';
import { Consent, FloatingContact, Header } from './components/Chrome.jsx';
import { GlobeHero } from './components/Story.jsx';
import { Abroad } from './components/Abroad.jsx';
import { ProjectHost } from './components/Work.jsx';
import { Marquee, Niche, Services } from './components/Services.jsx';
import { Faq, Pricing, Steps } from './components/Pricing.jsx';
import { Contact, Footer } from './components/Footer.jsx';

/** One page of the site. tradeKey is '' for the homepage, or an industry key (e.g. 'locksmith'). */
export default function App({ tradeKey = '' }) {
  const trade = TRADES[tradeKey] ? { key: tradeKey, ...TRADES[tradeKey] } : null;
  useReveal();
  useContactClicks();
  useSmoothScroll();
  useTilt();
  useScroll3D();
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <div className="progress" aria-hidden="true" />
      <Header home />
      <main id="main">
        <GlobeHero trade={trade} />
        <Abroad />
        <Marquee />
        {trade && <Niche trade={trade} />}
        <Services />
        <Pricing trade={trade} />
        <Steps />
        <Faq />
        <Contact trade={trade} />
      </main>
      <Footer />
      <FloatingContact trade={trade} />
      <ProjectHost />
      <Consent />
    </>
  );
}
