import { useEffect, useRef, useState } from 'react';
import { PRICING, SITE, fmt, pctOff } from '../data.jsx';
import { introOn, useLeadForm } from '../hooks.js';
import { ArrowUpRight, Facebook, Globe, Instagram, Mail, Phone, Pin, WhatsApp } from '../icons.jsx';

const ext = { target: '_blank', rel: 'noopener' };

function Marquee() {
  const set = (k) => (
    <div className="set" key={k}>
      {[0, 1].map((i) => [
        <span className="w" key={'a' + i}>Marcom Growth</span>, <span className="sep" key={'s' + i} />,
        <span className="w alt" key={'b' + i}>Marcom Growth</span>, <span className="sep" key={'t' + i} />,
      ])}
    </div>
  );
  return <div className="fmarq" aria-hidden="true"><div className="track">{set(0)}{set(1)}</div></div>;
}

export function Footer() {
  const { status, note, onSubmit } = useLeadForm('Footer form');
  const [yr, setYr] = useState(2026);
  useEffect(() => setYr(new Date().getFullYear()), []);
  return (
    <footer id="contact">
      <div className="wrap">
        <div>
          <div className="fcol"><h3>Get in touch</h3></div>
          <a className="cline" href="https://www.google.com/maps/search/?api=1&query=Richmond%2C+Texas" {...ext}><span><Pin /></span>Richmond, Texas</a>
          <a className="cline" href={'tel:' + SITE.phone}><span><Phone /></span>{SITE.phoneLabel}</a>
          <a className="cline" href={'https://wa.me/' + SITE.whatsapp} {...ext}><span><WhatsApp /></span>WhatsApp {SITE.whatsappLabel}</a>
          <a className="cline" href={'mailto:' + SITE.email}><span><Mail /></span>{SITE.email}</a>
          <div className="socials">
            <a href={SITE.instagram} {...ext} aria-label="Instagram"><Instagram /></a>
            <a href={SITE.facebook} {...ext} aria-label="Facebook"><Facebook /></a>
          </div>
        </div>
        <div>
          <h2 className="d">Ready to discuss <span className="g">your project?</span></h2>
          <form className="fform" id="footForm" onSubmit={onSubmit}>
            <input className="field full" name="name" placeholder="Name" required aria-label="Name" autoComplete="name" />
            <input className="field" name="email" type="email" placeholder="Email" required aria-label="Email" autoComplete="email" />
            <input className="field" name="phone" placeholder="Phone" aria-label="Phone" autoComplete="tel" />
            <input className="hp" name="_hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />
            <textarea className="field full" name="msg" placeholder="Tell us about your business and what you need" aria-label="Project description" />
            <button className="btn hot" type="submit" disabled={status !== 'idle'}>
              {status === 'sending' ? 'Sending...' : status === 'sent' ? 'Sent ✓' : <>Send message <ArrowUpRight /></>}
            </button>
          </form>
          <p className="consent">By sending this form you agree to our <a href="/privacy.html">privacy policy</a>.</p>
          <p className={'fnote' + (note ? (note.ok ? ' ok' : ' bad') : '')} aria-live="polite" style={{ marginTop: 14 }}>{note?.text}</p>
        </div>
        <div className="fcols">
          <div className="fabout">
            <a href="#top" aria-label="Marcom Growth, back to top"><img className="logo" src="/logo.png" alt="Marcom Growth" width="181" height="40" loading="lazy" decoding="async" /></a>
            <p>Marcom Growth designs and builds websites, online stores and SEO that turn visitors into customers.</p>
          </div>
          <nav className="fcol" aria-label="Explore">
            <h3>Explore</h3>
            <ul>{[['#top', 'Home'], ['#work', 'Our Work'], ['#pricing', 'Pricing'], ['#process', 'How we do it'], ['#faq', 'FAQ']].map(([h, l]) => <li key={h}><a href={h}>{l}</a></li>)}</ul>
          </nav>
          <nav className="fcol" aria-label="Services">
            <h3>Services</h3>
            <ul>{[['#services', 'Web Design'], ['#services', 'E-Commerce'], ['#services', 'Landing Pages'], ['#pricing', 'SEO']].map(([h, l]) => <li key={l}><a href={h}>{l}</a></li>)}</ul>
          </nav>
          <div className="fcol">
            <h3>Connect</h3>
            <ul>
              <li><a href={SITE.instagram} {...ext}><Instagram dot={false} />Instagram</a></li>
              <li><a href={SITE.facebook} {...ext}><Facebook />Facebook</a></li>
              <li><a href={'https://wa.me/' + SITE.whatsapp} {...ext}><WhatsApp full={false} />WhatsApp</a></li>
              <li><a href={'mailto:' + SITE.email}><Mail />Email us</a></li>
              <li><a href={SITE.web} {...ext}><Globe />marcomgrowth.com</a></li>
            </ul>
          </div>
        </div>
      </div>
      <Marquee />
      <div className="wrap fbar">
        <span>© <span id="yr">{yr}</span> Marcom Growth. All rights reserved.</span>
        <span className="lgl"><a href="/privacy.html">Privacy policy</a><a className="ftop" href="#top">Back to top <svg viewBox="0 0 16 16"><path d="M8 13V3M4 7l4-4 4 4" /></svg></a></span>
      </div>
    </footer>
  );
}

/** Christmas offer popup: once per visit, a few seconds after the intro. */
export function XmasPopup() {
  const [show, setShow] = useState(false);
  const goRef = useRef(null);
  const lastFocus = useRef(null);
  useEffect(() => {
    let seen = false;
    try { seen = sessionStorage.getItem('mgXmas') === '1'; } catch {}
    if (seen) return;
    const timers = [];
    const open = () => {
      if (seen) return; seen = true;
      try { sessionStorage.setItem('mgXmas', '1'); } catch {}
      lastFocus.current = document.activeElement;
      setShow(true);
    };
    const onDone = () => timers.push(setTimeout(open, 2500));
    if (introOn()) {
      addEventListener('intro:done', onDone, { once: true });
      timers.push(setTimeout(open, 9000));
    } else timers.push(setTimeout(open, 3500));
    return () => { removeEventListener('intro:done', onDone); timers.forEach(clearTimeout); };
  }, []);
  useEffect(() => {
    if (!show) return;
    goRef.current?.focus({ preventScroll: true });
    const esc = (e) => e.key === 'Escape' && close();
    addEventListener('keydown', esc);
    return () => removeEventListener('keydown', esc);
  }, [show]);
  const close = () => { setShow(false); lastFocus.current?.focus?.({ preventScroll: true }); };
  const rows = [['Web Design', 'web'], ['Online Stores', 'ecom'], ['SEO', 'seo']].map(([label, k]) => {
    const [, price, was] = PRICING[k].plans[0];
    return [label, price, was];
  });
  return (
    <div className={'xpop' + (show ? ' show' : '')} id="xpop" role="dialog" aria-modal="true" aria-labelledby="xtitle" aria-hidden={!show}
      onClick={(e) => e.target === e.currentTarget && close()}>
      <div className="xcard">
        <button className="xclose" type="button" aria-label="Close" onClick={close}>&times;</button>
        <div className="xhead">
          <svg className="tree" viewBox="0 0 100 110" aria-hidden="true">
            <path d="M50 4l9 18H41z" fill="#FFE08A" /><path d="M50 14 22 54h14L14 84h72L64 54h14z" fill="#1F8A4C" /><path d="M50 14 32 40h36z" fill="#27A35B" />
            <rect x="44" y="84" width="12" height="16" rx="2" fill="#7A3B12" />
            <circle cx="40" cy="50" r="3.4" fill="#FFE08A" /><circle cx="60" cy="62" r="3.4" fill="#fff" /><circle cx="34" cy="74" r="3.4" fill="#FFB547" /><circle cx="66" cy="76" r="3.4" fill="#FFE08A" /><circle cx="50" cy="66" r="3" fill="#fff" />
          </svg>
          <span className="xkick">🎄 CHRISTMAS SALE</span><h3 id="xtitle">Our Christmas gift to your business</h3>
        </div>
        <div className="xbody">
          <p>To celebrate Christmas, every Marcom Growth package is discounted: up to 80% off web design, 40% off online stores and 43% off SEO. Here's where prices start:</p>
          <ul className="xlist">
            {rows.map(([label, price, was]) => (
              <li key={label}><span>{label}</span><div><b>${fmt(price)}</b><s>${fmt(was)}</s><em>{pctOff(price, was)}% off</em></div></li>
            ))}
          </ul>
          <div className="xacts">
            <a className="btn hot" href="#pricing" ref={goRef} onClick={close}>See Christmas prices</a>
            <button className="btn later" type="button" onClick={close}>Maybe later</button>
          </div>
        </div>
      </div>
    </div>
  );
}
