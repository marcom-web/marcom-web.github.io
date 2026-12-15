import { SERVICES, TRADES, waHello } from '../data.jsx';
import { pickService, pickTab } from '../hooks.js';
import { ArrowUpRight } from '../icons.jsx';
import { Split } from './Split.jsx';

const LINE = ['Cleaning', 'Locksmiths', 'Restaurants', 'Online stores', 'Painters', 'Property', 'Home repair', 'Events and decor'];

export function Marquee() {
  const row = (k) => <span key={k}>{LINE.map((t) => <span key={t}>{t}<i>✦</i></span>)}</span>;
  return <div className="mq" aria-hidden="true"><div>{row(0)}{row(1)}</div></div>;
}

export function Services() {
  return (
    <section className="sec" id="services">
      <div className="wrap">
        <div className="head rv">
          <p className="eyebrow">What we do</p>
          <h2><Split>Everything a local business needs to get found and booked</Split></h2>
        </div>
        <div className="svc">
          {SERVICES.map((s, i) => (
            <article className="svc-row rv" key={s.h}>
              <div className="svc-img" data-s3d="">
                <img src={`/${s.img}.webp`} alt={s.alt} width="1100" height="900" loading={i ? 'lazy' : undefined} decoding="async" />
              </div>
              <div className="svc-txt">
                <h3>{s.h}</h3>
                <p>{s.p}</p>
                <a className="btn btn-secondary" href={s.href}
                  onClick={() => (s.tab ? pickTab(s.tab) : pickService(s.pick))}>{s.cta}</a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Industry page only: what a website in this trade needs. */
export function Niche({ trade }) {
  return (
    <section className="sec niche">
      <div className="wrap">
        <div className="head rv">
          <p className="eyebrow">{trade.label}</p>
          <h2><Split>{`What a ${trade.noun} website needs`}</Split></h2>
          <p>{trade.sub}</p>
        </div>
        <ul className="cards4">
          {trade.feats.map(([h, p], i) => (
            <li className="card tilt rv" key={h}><span className="num">{String(i + 1).padStart(2, '0')}</span><h3>{h}</h3><p>{p}</p></li>
          ))}
        </ul>
        <div className="ctas">
          <a className="btn" href="#finder">See my price</a>
          <a className="btn btn-secondary" href={waHello(trade.noun)} target="_blank" rel="noopener">Ask on WhatsApp</a>
        </div>
      </div>
    </section>
  );
}

export function Industries({ current }) {
  return (
    <section className="sec inds">
      <div className="wrap">
        <div className="head rv">
          <p className="eyebrow">Industries</p>
          <h2><Split>{current ? 'We also build for' : 'Built for businesses like yours'}</Split></h2>
          <p>Every site is planned around how your customers actually buy.</p>
        </div>
        <div className="ind-grid">
          {Object.entries(TRADES).map(([k, t]) => (
            <a key={k} className={'ind tilt rv' +(k === current ? ' on' : '')} href={`/${k}.html`} aria-current={k === current ? 'page' : undefined}>
              <b>{t.label}</b><span>{t.title} <ArrowUpRight /></span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
