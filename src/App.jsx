import { TRADES } from './data.jsx';
import { useContactClicks, useReveal } from './hooks.js';
import { useScroll3D, useSmoothScroll, useTilt } from './motion.js';
import { Consent, FloatingContact, Header } from './components/Chrome.jsx';
import { StreetHero } from './components/Hero.jsx';
import { Industries, Marquee, Niche, Services } from './components/Services.jsx';
import { Work } from './components/Work.jsx';
import { Faq, Pricing, Steps } from './components/Pricing.jsx';
import { Contact, Footer, Social } from './components/Footer.jsx';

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
      <Header home />
      <main id="main">
        <StreetHero trade={trade} />
        <Marquee />
        {trade && <Niche trade={trade} />}
        <Services />
        <Work focus={trade?.work} />
        <Industries current={tradeKey} />
        <Pricing trade={trade} />
        <Steps />
        <Faq />
        <Social trade={trade} />
        <Contact trade={trade} />
      </main>
      <Footer />
      <FloatingContact trade={trade} />
      <Consent />
    </>
  );
}
