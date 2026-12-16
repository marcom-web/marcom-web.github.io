import { useEffect, useRef, useState } from 'react';
import { FAQ, PICK, PRICING, STEPS, fmt, pctOff } from '../data.jsx';
import { bus, pickService, track } from '../hooks.js';
import { Slider } from './Work.jsx';
import { Split } from './Split.jsx';

const GOALS = [['web', 'More calls and bookings'], ['ecom', 'Sell products online'], ['seo', 'Show up on Google']];
const SIZES = [['small', 'Just starting'], ['grow', 'Growing'], ['big', 'Established']];

function Price({ p }) {
  return (
    <p className="price"><b>${fmt(p[1])}</b> <s>${fmt(p[2])}</s> <span className="save">Save {pctOff(p[1], p[2])}%</span></p>
  );
}

/** Two quick questions inside the pricing section; the answer highlights the matching plan card. */
function Picker({ goal, size, setGoal, setSize }) {
  const plan = goal && size ? PRICING[goal].plans[PICK[goal][size]] : null;
  return (
    <div className="picker rv" id="finder">
      <div className="pk-q" role="group" aria-labelledby="fq1">
        <span id="fq1">Not sure? I need</span>
        {GOALS.map(([v, l]) => <button key={v} type="button" className="chip" aria-pressed={goal === v} onClick={() => setGoal(v)}>{l}</button>)}
      </div>
      <div className="pk-q" role="group" aria-labelledby="fq2">
        <span id="fq2">and my business is</span>
        {SIZES.map(([v, l]) => <button key={v} type="button" className="chip" aria-pressed={size === v} onClick={() => setSize(v)}>{l}</button>)}
      </div>
      <p className="pk-out" aria-live="polite">
        {plan ? <>Best fit: <b>{PRICING[goal].label} {plan[0]}</b>, ${fmt(plan[1])}. It&rsquo;s highlighted below.</> : 'Answer both and we’ll highlight the plan that fits.'}
      </p>
    </div>
  );
}

export function Pricing({ trade }) {
  const [tab, setTab] = useState('web');
  const [goal, setGoal] = useState(trade?.goal || null);
  const [size, setSize] = useState(trade?.size || null);
  const sec = useRef(null);
  const rec = goal && size && goal === tab ? PICK[goal][size] : -1;
  useEffect(() => {
    const on = (e) => setTab(e.detail);
    bus.addEventListener('tab', on);
    return () => bus.removeEventListener('tab', on);
  }, []);
  const pickGoal = (g) => { setGoal(g); setTab(g); };
  // slide the recommended plan into view (after the slider has reset for a new tab)
  useEffect(() => {
    if (rec < 0) return undefined;
    const t = setTimeout(() => {
      const track = sec.current?.querySelector('.plan-slider .slider-track'), card = track?.children[rec];
      if (card) track.scrollTo({ left: card.offsetLeft - track.firstElementChild.offsetLeft, behavior: 'smooth' });
    }, 80);
    return () => clearTimeout(t);
  }, [rec, tab]);
  const onKey = (e) => {
    const keys = Object.keys(PRICING), d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const n = keys[(keys.indexOf(tab) + d + keys.length) % keys.length];
    setTab(n);
    e.currentTarget.parentElement.querySelector(`[data-k="${n}"]`)?.focus();
  };
  return (
    <section className="sec pricing" id="pricing" ref={sec}>
      <div className="wrap">
        <div className="head head-row rv">
          <div>
            <p className="eyebrow">Pricing</p>
            <h2><Split>Pick your plan</Split></h2>
          </div>
          <div className="tabs" role="tablist" aria-label="Service">
            {Object.entries(PRICING).map(([k, v]) => (
              <button key={k} type="button" role="tab" data-k={k} aria-selected={tab === k} tabIndex={tab === k ? 0 : -1}
                onClick={() => setTab(k)} onKeyDown={onKey}>{v.label}</button>
            ))}
          </div>
        </div>
        <Picker goal={goal} size={size} setGoal={pickGoal} setSize={setSize} />
        <Slider label={PRICING[tab].label + ' plans'} className="plan-slider rv" resetKey={tab}>
          {PRICING[tab].plans.map((p, i) => (
            <article className={'plan tilt' + (i === rec ? ' rec' : '')} key={tab + p[0]}>
              {i === rec && <span className="rec-badge">Recommended for you</span>}
              <h3>{p[0]}</h3>
              <p className="muted">{p[3]}</p>
              <Price p={p} />
              <a className="btn btn-block" href="#contact"
                onClick={() => { pickService(PRICING[tab].label, `I'm interested in the ${p[0]} plan.`); track('plan_chosen', { plan: tab + ' ' + p[0], from: i === rec ? 'picker' : 'list' }); }}>Choose {p[0]}</a>
              <ul className="ticks">{p[4].map((x) => <li key={x}>{x}</li>)}</ul>
            </article>
          ))}
        </Slider>
        <p className="small center">Christmas prices, in USD. Need something custom? <a href="#contact">Tell us what you need</a>.</p>
      </div>
    </section>
  );
}

export function Steps() {
  return (
    <section className="sec steps-sec" id="how-it-works" data-s3d="">
      <div className="wrap">
        <div className="head rv"><p className="eyebrow">How it works</p><h2><Split>From first message to on the map</Split></h2></div>
        <ol className="tl">
          {STEPS.map(([h, p], i) => (
            <li key={h} style={{ '--at': i / STEPS.length }}><span className="tl-dot">{String(i + 1).padStart(2, '0')}</span><h3>{h}</h3><p>{p}</p></li>
          ))}
          <li className="tl-end" style={{ '--at': 1 }}>
            <span className="tl-dot"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12zm0-9.4a2.6 2.6 0 1 1 0-5.2 2.6 2.6 0 0 1 0 5.2z" /></svg></span>
            <h3>You&rsquo;re on the map</h3><p>Your site is live, ready for customers.</p>
          </li>
        </ol>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section className="sec faq" id="faq">
      <div className="wrap faq-grid">
        <div className="head rv"><p className="eyebrow">FAQ</p><h2><Split>Good questions</Split></h2>
          <p>Something else on your mind? Ask us on WhatsApp or in the form below.</p></div>
        <div className="qa rv">
          {FAQ.map(([q, a], i) => <details key={q} open={i === 0}><summary>{q}</summary><p>{a}</p></details>)}
        </div>
      </div>
    </section>
  );
}
