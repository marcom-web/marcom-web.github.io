import { SERVICES, waHello } from '../data.jsx';
import { pickService, pickTab } from '../hooks.js';
import { ArrowUpRight } from '../icons.jsx';
import { Split } from './Split.jsx';

const LINE = ['Cleaning', 'Locksmiths', 'Restaurants', 'Online stores', 'Painters', 'Property', 'Home repair', 'Events and decor'];

export function Marquee() {
  const row = (k) => <span key={k}>{LINE.map((t) => <span key={t}>{t}<i>✦</i></span>)}</span>;
  return <div className="mq" aria-hidden="true"><div>{row(0)}{row(1)}</div></div>;
}

// Small illustrations for each service tile (pure HTML/CSS, animated when the tile scrolls in).
const SHOTS = ['nycbus', 'festive', 'elcandado'];
const VISUAL = {
  web: () => (
    <div className="bv-web" aria-hidden="true">
      <div className="bv-bar"><i /><i /><i /></div>
      <div className="bv-screens">{SHOTS.map((k, i) => <img key={k} src={`/images/work/${k}-640.webp`} alt="" width="640" height="400" loading="lazy" decoding="async" style={{ '--k': i }} />)}</div>
    </div>
  ),
  seo: () => (
    <div className="bv-seo" aria-hidden="true">
      <div className="bv-search">Searching nearby…</div>
      <div className="bv-res me"><b /><span>Your business</span></div>
      <div className="bv-res"><i /><i /></div>
      <div className="bv-res"><i /><i /></div>
    </div>
  ),
  ai: () => (
    <div className="bv-ai" aria-hidden="true">
      <p className="sys">Missed call</p>
      <p className="out">Sorry we missed you! Want to book a time?</p>
      <p className="in">Yes please, tomorrow morning?</p>
      <p className="out">Done. See you at 10am ✓</p>
    </div>
  ),
  br: () => (
    <div className="bv-br" aria-hidden="true">
      <img src="/images/mark.webp" alt="" width="650" height="420" loading="lazy" decoding="async" />
      <div><span style={{ background: '#FF493B' }} /><span style={{ background: '#FF795B' }} /><span style={{ background: '#0B1117' }} /><span style={{ background: '#FBFAFA' }} /></div>
      <b>Aa</b>
    </div>
  ),
};
const KEYS = ['web', 'seo', 'ai', 'br'];

export function Services() {
  return (
    <section className="sec svc-sec" id="what-we-do">
      <div className="wrap">
        <div className="head head-row rv">
          <div>
            <p className="eyebrow">What we do</p>
            <h2><Split>Everything to get found and booked</Split></h2>
          </div>
          <a className="btn btn-secondary" href="#pricing">See all prices</a>
        </div>
        <div className="bento">
          {SERVICES.map((s, i) => {
            const V = VISUAL[KEYS[i]];
            return (
              <article className={'bt bt-' + KEYS[i] + ' tilt rv'} key={s.h}>
                <V />
                <div className="bt-txt">
                  <h3>{s.h}</h3>
                  <p>{s.p}</p>
                  <a className="bt-link" href={s.href} onClick={() => (s.tab ? pickTab(s.tab) : pickService(s.pick))}>{s.cta} <ArrowUpRight /></a>
                </div>
              </article>
            );
          })}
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

