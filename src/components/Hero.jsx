import { useEffect, useRef } from 'react';
import { SITE, WORK } from '../data.jsx';
import { afterIntro, useLeadForm } from '../hooks.js';
import { ArrowUpRight, ChatIcon } from '../icons.jsx';

/** 3D logo: loaded only on desktop, after the page is idle, so it never slows first paint. */
function Chevron() {
  const host = useRef(null);
  useEffect(() => {
    const el = host.current;
    if (el.dataset.gl) return; // run once, even under React StrictMode in dev
    el.dataset.gl = '1';
    const img = el.querySelector('.fallback');
    let done = false;
    const still = (cls) => { el.classList.add(cls); if (!img.getAttribute('src')) img.src = img.dataset.src; };
    if (matchMedia('(max-width: 640px), (prefers-reduced-motion: reduce)').matches) { still('static'); return; }
    const url = '/hero3d.min.js';
    const load = () => {
      if (done) return; done = true;
      import(/* @vite-ignore */ url)
        .then((m) => { m.startGL(el); if (el.classList.contains('nogl')) still('nogl'); })
        .catch(() => still('nogl'));
    };
    const idle = () => ('requestIdleCallback' in window ? requestIdleCallback(load, { timeout: 1500 }) : setTimeout(load, 200));
    const afterLoad = () => (document.readyState === 'complete' ? idle() : addEventListener('load', idle, { once: true }));
    return afterIntro(afterLoad, 6000);
  }, []);
  return (
    <div id="chev" ref={host} aria-hidden="true">
      <img className="fallback" data-src="/mark-3d.webp" alt="" width="720" height="560" decoding="async" />
    </div>
  );
}

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="blob b1" /><div className="blob b2" />
      <svg className="doodle d1" viewBox="0 0 160 170" fill="none" aria-hidden="true">
        <path d="M20 150c40-10 70-40 60-80S30 40 50 20s70 0 70 40-30 60 0 80 30-10 25-20" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" opacity=".85" />
        <circle cx="20" cy="150" r="9" fill="#ED1C24" /><circle cx="145" cy="120" r="6" fill="#FFB547" /><circle cx="50" cy="20" r="5" fill="#F47B20" />
      </svg>
      <span className="tri" aria-hidden="true" />
      <div className="wrap">
        <div>
          <h1 className="d">
            <span className="row o">Websites</span>{' '}
            <span className="row">that win</span>{' '}
            <span className="row"><span className="box hero-word"><span>customers</span></span></span>
          </h1>
          <p>Marcom Growth designs and builds websites and online stores for service businesses. 23 of them are live across the US, Canada, the UK and Australia.</p>
          <div className="ctas">
            <a className="btn hot" href="#work">See our work <ArrowUpRight /></a>
            <a className="btn white" href={'tel:' + SITE.phone}>Call Now <ChatIcon /></a>
          </div>
        </div>
        <Chevron />
      </div>
    </section>
  );
}

export function Talk() {
  const { status, note, onSubmit } = useLeadForm('Top form');
  return (
    <section className="talk" id="talk">
      <div className="wrap">
        <h2 className="d">Let's talk about <span className="g">your project</span></h2>
        <form id="talkForm" onSubmit={onSubmit}>
          <input className="field" name="name" placeholder="Name" required aria-label="Name" autoComplete="name" />
          <input className="field" name="email" type="email" placeholder="Email" required aria-label="Email" autoComplete="email" />
          <input className="field" name="phone" placeholder="Phone" aria-label="Phone" autoComplete="tel" />
          <input className="hp" name="_hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />
          <button className="btn hot" type="submit" disabled={status !== 'idle'}>
            {status === 'sending' ? 'Sending...' : status === 'sent' ? 'Sent ✓' : 'Send'}
          </button>
        </form>
        <p className={note ? 'fnote ' + (note.ok ? 'ok' : 'bad') : 'note fnote'} aria-live="polite">
          {note ? note.text : "Leave your details and we'll get back to you. No spam, ever."}
        </p>
        <p className="consent">By sending this form you agree to our <a href="/privacy.html">privacy policy</a>.</p>
      </div>
    </section>
  );
}

/** The two scrolling client-name ribbons. */
export function Bands() {
  const names = WORK.map((w) => w.name);
  const row = (list) => [...list, ...list].map((n, i) => <span key={i}>{n}</span>);
  return (
    <div className="bands" aria-hidden="true">
      <div className="band b"><div className="t" id="bandB">{row(names.slice(11))}</div></div>
      <div className="band a"><div className="t" id="bandA">{row(names.slice(0, 11))}</div></div>
    </div>
  );
}
