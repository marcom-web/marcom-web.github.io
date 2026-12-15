// Page chrome: header, floating WhatsApp button, mobile quick-contact bar and cookie consent.
import { useEffect, useState } from 'react';
import { SITE, waHello } from '../data.jsx';
import { hasPixels, startPixels } from '../hooks.js';
import { WhatsApp } from '../icons.jsx';

const NAV = [['#services', 'Services'], ['#work', 'Our work'], ['#pricing', 'Pricing'], ['#faq', 'FAQ']];

export function Header({ home }) {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    // the header turns solid once the street hero has scrolled past
    const street = document.querySelector('.street');
    const on = () => setSolid(street ? street.getBoundingClientRect().bottom < 90 : scrollY > 8);
    on();
    addEventListener('scroll', on, { passive: true });
    return () => removeEventListener('scroll', on);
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
          <img src="/logo.png" alt="Marcom Growth" width="160" height="35" />
        </a>
        <nav id="nav" aria-label="Main" onClick={() => setOpen(false)}>
          {NAV.map(([h, l]) => <a key={h} href={pre + h}>{l}</a>)}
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
      <a className="wa-float" href={waHello(trade?.noun)} target="_blank" rel="noopener" aria-label="Chat on WhatsApp"><WhatsApp /></a>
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
