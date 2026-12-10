import { useState } from 'react';
import { FAQ, PRICING, SITE, fmt, pctOff } from '../data.jsx';
import { onTabKeys, useTabIndicator } from '../hooks.js';
import { PhonePath, RocketPaths, Sparkle } from '../icons.jsx';

export function Pricing() {
  const [svc, setSvc] = useState('web');
  const [idx, setIdx] = useState(0);
  const [swapped, setSwapped] = useState(false); // replay the card animation only after a click
  const listRef = useTabIndicator(svc);
  const [name, price, was, tag, feats] = PRICING[svc].plans[idx];
  const pick = (s, i) => { setSvc(s); setIdx(i); setSwapped(true); };
  const fillQuote = () => {
    const ta = document.querySelector('#footForm textarea');
    if (ta && !ta.value) ta.value = `I am interested in the ${PRICING[svc].label} ${name} plan ($${fmt(price)}).`;
  };
  const key = svc + idx;
  return (
    <section className="pricing" id="pricing">
      <div className="wrap">
        <div className="center">
          <h2 className="d rv">Christmas <span className="g">pricing</span> packages</h2>
          <p className="sub">Our Christmas Sale is on: every package is discounted for a limited time. Pick a service, then a plan.</p>
        </div>
        <div className="pbox">
          <div className="ptabs"><div className="tabs" id="ptabs" role="tablist" aria-label="Pricing by service" ref={listRef}><i aria-hidden="true" />
            {Object.entries(PRICING).map(([s, v]) => (
              <button key={s} className={svc === s ? 'on' : undefined} role="tab" aria-selected={svc === s}
                tabIndex={svc === s ? 0 : -1} onClick={() => pick(s, 0)} onKeyDown={onTabKeys}>{v.label}</button>
            ))}
          </div></div>
          <div className="plans" id="plans">
            {PRICING[svc].plans.map((p, i) => (
              <button key={svc + i} className={i === idx ? 'on' : undefined} onClick={() => pick(svc, i)}>{p[0]}</button>
            ))}
          </div>
          <div className="pgrid">
            <div className="plead">
              <h3 className="d">A plan for every <span className="box"><span>stage</span></span></h3>
              <p>Start small and upgrade as you grow. Every package is designed and built around your business, not a template.</p>
              <svg className="pd" viewBox="0 0 220 120" fill="none" aria-hidden="true">
                <path d="M8 92c22-40 52-56 74-38s-8 52 22 50 40-70 70-74 34 30 38 44" stroke="url(#pdg)" strokeWidth="10" strokeLinecap="round" />
                <circle cx="196" cy="24" r="12" fill="#FFB547" /><circle cx="18" cy="30" r="7" fill="#ED1C24" />
                <defs><linearGradient id="pdg" x1="0" x2="1"><stop stopColor="#ED1C24" /><stop offset="1" stopColor="#FFB547" /></linearGradient></defs>
              </svg>
            </div>
            <div className={'pcard' + (swapped ? ' pswap' : '')} id="pcard" key={'c' + key}>
              <span className="xtag"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.4 4.9 5.4.8-3.9 3.8.9 5.4L12 14.4 7.2 16.9l.9-5.4L4.2 7.7l5.4-.8z" /></svg>Christmas price</span>
              <span className="pi"><svg viewBox="0 0 24 24"><RocketPaths /></svg></span>
              <div className="pn" id="pname">{name}</div>
              <div className="pp"><b><small>$</small><span id="pprice">{fmt(price)}</span></b><s id="pwas">${fmt(was)}</s></div>
              <div className="pt" id="ptag">{tag}</div>
              <span className="save" id="psave">Save ${fmt(was - price)} ({pctOff(price, was)}% off)</span>
              <a className="btn" id="pquote" href="#contact" onClick={fillQuote}>Get a quote <Sparkle /></a>
            </div>
            <div className={'pfeat' + (swapped ? ' pswap' : '')} key={'f' + key}>
              <h4>What's included</h4>
              <ul id="pfeat">{feats.map((f) => <li key={f}>{f}</li>)}</ul>
            </div>
          </div>
          <p className="pnote">Prices in USD. Need something custom? <a href="#contact" style={{ color: '#fff', textDecoration: 'underline' }}>Tell us what you need</a>.</p>
        </div>
      </div>
    </section>
  );
}

const STEPS = [
  [<PhonePath key="p" />, 'Discovery call', 'We learn your business, your customers and what the site needs to achieve.'],
  [<><path d="M12 19l7-7 3 3-7 7-3-3z" /><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" /><path d="M2 2l7.6 7.6" /><circle cx="11" cy="11" r="2" /></>, 'Design', 'You see your main pages fully designed before anything is built.'],
  [<><path d="M21 12a9 9 0 1 1-3-6.7L21 8" /><path d="M21 3v5h-5" /></>, 'Revisions', "We refine the design with your feedback until it's exactly right."],
  [<RocketPaths key="r" />, 'Launch', 'We build, test on every device, connect your domain and go live.'],
];

export function Process() {
  return (
    <section className="sec center" id="process">
      <div className="wrap">
        <h2 className="d rv">Our <span className="g">process</span></h2>
        <p className="sub">A simple four-step process, so you always know what's happening and what's next.</p>
        <div className="proc">
          {STEPS.map(([icon, h, p], i) => (
            <div className="step" key={h}>
              <span className="ic"><svg viewBox="0 0 24 24">{icon}</svg></span>
              <div className="n">{String(i + 1).padStart(2, '0')}</div><h3>{h}</h3><p>{p}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section className="sec" id="faq" style={{ paddingTop: 20 }}>
      <div className="wrap faq">
        <div>
          <h2 className="d rv">Got <span className="g">questions?</span></h2>
          <p className="sub">Call {SITE.phoneLabel} or email {SITE.email} and we'll answer anything else.</p>
        </div>
        <div className="qs">
          {FAQ.map(([q, a], i) => (
            <div key={i} className={'q' + (open === i ? ' open' : '')}>
              <button id={'qb' + (i + 1)} aria-expanded={open === i} aria-controls={'qa' + (i + 1)}
                onClick={() => setOpen(open === i ? -1 : i)}>{q}<i aria-hidden="true" /></button>
              <div className="a" id={'qa' + (i + 1)} role="region" aria-labelledby={'qb' + (i + 1)}><div><p>{a}</p></div></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
