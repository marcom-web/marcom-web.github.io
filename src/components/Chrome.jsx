// Page chrome: header, floating WhatsApp button, mobile quick-contact bar and cookie consent.
import { useEffect, useState } from 'react';
import { SITE, waHello } from '../data.jsx';
import { hasPixels, startPixels } from '../hooks.js';
import { WhatsAppLogo } from '../icons.jsx';

// Labels match each section's own name, in page order.
const NAV = [['#work', 'Our work'], ['#what-we-do', 'What we do'], ['#pricing', 'Pricing'], ['#how-it-works', 'How it works'], ['#faq', 'FAQ']];

export function Header({ home }) {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const [active, setActive] = useState('');
  useEffect(() => {
    // the header turns solid once the globe story has scrolled past
    const story = document.querySelector('.story');
    const targets = NAV.map(([h]) => document.querySelector(h)).filter(Boolean);
    let raf = 0;
    const on = () => { if (!raf) raf = requestAnimationFrame(check); };
    const check = () => {
      raf = 0;
      setSolid(story ? story.getBoundingClientRect().bottom < 90 : scrollY > 8);
      // highlight the section being read: the last one whose top has passed 40% of the screen
      let cur = '';
      for (const t of targets) if (t.getBoundingClientRect().top < innerHeight * 0.4) cur = '#' + t.id;
      if (cur === '#how-it-works' || cur === '#faq' || cur === '#pricing') { const c = document.querySelector('#contact'); if (c && c.getBoundingClientRect().top < innerHeight * 0.4) cur = ''; }
      setActive(cur);
    };
    check();
    addEventListener('scroll', on, { passive: true });
    return () => { removeEventListener('scroll', on); cancelAnimationFrame(raf); };
  }, []);
  useEffect(() => {
    if (!open) return undefined;
    const esc = (e) => e.key === 'Escape' && setOpen(false);
    addEventListener('keydown', esc);
    return () => removeEventListener('keydown', esc);
  }, [open]);
  const pre = home ? '' : '/';
  return (
    <header className={'hdr' + (solid || open ? ' solid' : '') + (open ? ' open' : '')}>
      <div className="wrap bar">
        <a className="logo" href={home ? '#top' : '/'} aria-label="Marcom Growth home">
          <img src="/images/logo.png" alt="Marcom Growth" width="160" height="35" />
        </a>
        <nav id="nav" aria-label="Main" onClick={() => setOpen(false)}>
          {NAV.map(([h, l]) => <a key={h} href={pre + h} className={active === h ? 'on' : undefined} aria-current={active === h ? 'location' : undefined}>{l}</a>)}
          <a className="btn nav-cta" href={pre + '#contact'}>Get a free quote</a>
        </nav>
        <a className="btn btn-sm hdr-cta" href={pre + '#contact'}>Get a free quote</a>
        <button className="menu" type="button" aria-label="Menu" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>
          <i /><i />
        </button>
      </div>
    </header>
  );
}

export function FloatingContact({ trade }) {
  return (
    <>
      <a className="wa-float" href={waHello(trade?.noun)} target="_blank" rel="noopener" aria-label="Chat on WhatsApp"><WhatsAppLogo /></a>
      <nav className="quick" aria-label="Quick contact">
        <a href={'tel:' + SITE.phone}>Call</a>
        <a href={waHello(trade?.noun)} target="_blank" rel="noopener">WhatsApp</a>
        <a className="hot" href="#contact">Free quote</a>
      </nav>
    </>
  );
}

/** Asks before loading ad and analytics pixels. Only shown when pixel IDs are configured. */
export function Consent() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    if (!hasPixels()) return;
    let v = null;
    try { v = localStorage.ck; } catch { /* storage blocked */ }
    if (v === '1') startPixels();
    else if (v !== '0') setShow(true);
  }, []);
  if (!show) return null;
  const pick = (v) => { try { localStorage.ck = v; } catch { /* storage blocked */ } if (v === '1') startPixels(); setShow(false); };
  return (
    <div className="consent" role="dialog" aria-label="Cookies">
      <p>We use cookies to see which ads work. <a href="/privacy.html">Privacy policy</a></p>
      <div><button className="btn btn-sm btn-ghost" type="button" onClick={() => pick('0')}>Decline</button>
        <button className="btn btn-sm" type="button" onClick={() => pick('1')}>Accept</button></div>
    </div>
  );
}
