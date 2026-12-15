import { useEffect, useState } from 'react';
import { FAQ, PICK, PRICING, STEPS, fmt, pctOff, waLink } from '../data.jsx';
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

function Finder({ trade, onPick }) {
  const [goal, setGoal] = useState(trade?.goal || null);
  const [size, setSize] = useState(trade?.size || null);
  const plan = goal && size ? PRICING[goal].plans[PICK[goal][size]] : null;
  useEffect(() => { if (goal) onPick(goal); }, [goal]);
  const noun = trade?.noun || 'business';
  return (
    <div className="finder rv" id="finder">
      <div>
        <h3>Not sure which plan?</h3>
        <p>Two taps and we’ll show you the right one.</p>
      </div>
      <div>
        <p className="q" id="fq1">What do you need most?</p>
        <div className="chips" role="group" aria-labelledby="fq1">
          {GOALS.map(([v, l]) => <button key={v} type="button" className="chip" aria-pressed={goal === v} onClick={() => setGoal(v)}>{l}</button>)}
        </div>
        <p className="q" id="fq2">Where is your business today?</p>
        <div className="chips" role="group" aria-labelledby="fq2">
          {SIZES.map(([v, l]) => <button key={v} type="button" className="chip" aria-pressed={size === v} onClick={() => setSize(v)}>{l}</button>)}
        </div>
        <div aria-live="polite">
          {plan && (
            <div className="finder-result">
              <h4>Your best fit: {PRICING[goal].label} {plan[0]}</h4>
              <Price p={plan} />
              <ul className="ticks">{plan[4].slice(0, 4).map((x) => <li key={x}>{x}</li>)}</ul>
              <div className="ctas">
                <a className="btn" href="#contact" onClick={() => { pickService(PRICING[goal].label, `I'm interested in the ${plan[0]} plan.`); track('plan_chosen', { plan: goal + ' ' + plan[0], from: 'finder' }); }}>Get this plan</a>
                <a className="btn btn-secondary" target="_blank" rel="noopener"
                  href={waLink(`Hi Marcom Growth, I'm interested in the ${PRICING[goal].label} ${plan[0]} plan ($${plan[1]}) for my ${noun}.`)}>Ask on WhatsApp</a>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function Pricing({ trade }) {
  const [tab, setTab] = useState('web');
  useEffect(() => {
    const on = (e) => setTab(e.detail);
    bus.addEventListener('tab', on);
    return () => bus.removeEventListener('tab', on);
  }, []);
  const onKey = (e) => {
    const keys = Object.keys(PRICING), d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const n = keys[(keys.indexOf(tab) + d + keys.length) % keys.length];
    setTab(n);
    e.currentTarget.parentElement.querySelector(`[data-k="${n}"]`)?.focus();
  };
  return (
    <section className="sec pricing" id="pricing">
      <div className="wrap">
        <Finder trade={trade} onPick={setTab} />
        <div className="head head-row rv">
          <div>
            <p className="eyebrow">Christmas prices</p>
            <h2><Split>Pick your spot</Split></h2>
          </div>
          <div className="tabs" role="tablist" aria-label="Service">
            {Object.entries(PRICING).map(([k, v]) => (
              <button key={k} type="button" role="tab" data-k={k} aria-selected={tab === k} tabIndex={tab === k ? 0 : -1}
                onClick={() => setTab(k)} onKeyDown={onKey}>{v.label}</button>
            ))}
          </div>
        </div>
        <Slider label={PRICING[tab].label + ' plans'} className="plan-slider" resetKey={tab}>
          {PRICING[tab].plans.map((p) => (
            <article className="plan tilt" key={tab + p[0]}>
              <h3>{p[0]}</h3>
              <p className="muted">{p[3]}</p>
              <Price p={p} />
              <a className="btn btn-block" href="#contact"
                onClick={() => { pickService(PRICING[tab].label, `I'm interested in the ${p[0]} plan.`); track('plan_chosen', { plan: tab + ' ' + p[0] }); }}>Choose {p[0]}</a>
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
    <section className="sec steps-sec">
      <div className="wrap">
        <div className="head rv"><p className="eyebrow">How it works</p><h2><Split>Open in four steps</Split></h2></div>
        <ol className="steps">
          {STEPS.map(([h, p], i) => <li className="card tilt rv" key={h}><span className="num">{String(i + 1).padStart(2, '0')}</span><h3>{h}</h3><p>{p}</p></li>)}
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
        <div className="qa">
          {FAQ.map(([q, a], i) => <details key={q} open={i === 0}><summary>{q}</summary><p>{a}</p></details>)}
        </div>
      </div>
    </section>
  );
}
