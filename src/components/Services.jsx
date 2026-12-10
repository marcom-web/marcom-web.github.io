import { useState } from 'react';
import { onTabKeys, useTabIndicator } from '../hooks.js';

const SIZES_STAGE = '(max-width:900px) min(600px,92vw), 560px';

export function Laptop({ img, alt, sizes, lazy = true }) {
  return (
    <div className="laptop">
      <div className="lid"><div className="scr">
        <img src={`/${img}.webp`} srcSet={`/${img}-640.webp 640w, /${img}.webp 960w`} sizes={sizes}
          width="960" height="600" decoding="async" alt={alt} loading={lazy ? 'lazy' : undefined} />
      </div></div>
      <div className="base" />
    </div>
  );
}

const PANELS = [
  { tab: 'Websites', k: 'Websites', h: 'Business websites that', box: 'bring in enquiries',
    p: 'Multi-page sites for service businesses: a clear offer, real proof you are the best choice, and a quote or booking button on every page.',
    ticks: ['Designed around your brand, not a template', 'Service and location pages built to rank locally', 'Call, quote and booking buttons that convert'],
    img: 'weuno', alt: 'WeUno website', chip: ['WeUno', 'Software & AI · United Kingdom'] },
  { tab: 'Online stores', k: 'E-commerce', h: 'Online stores that', box: 'sell 24/7',
    p: 'Product catalogues, smooth checkout and delivery options, so your customers can go from browsing to paying in a few taps.',
    ticks: ['Catalogue and categories set up for you', 'Cart and checkout that work on any phone', 'Delivery zones, offers and order alerts'],
    img: 'alquraysh', alt: 'Al-Quraysh Supermarket website', chip: ['Al-Quraysh Supermarket', 'Peterborough, UK'] },
  { tab: 'Landing pages', k: 'Landing pages', h: 'One page. One goal.', box: 'More leads.',
    p: 'Focused pages for offers, launches and ad campaigns, where every section moves the visitor closer to calling or booking.',
    ticks: ['Built to match your ads and offers', 'Loads fast on mobile data', 'Lead forms straight to your inbox'],
    img: 'nycbus', alt: 'NYC Ultimate Party Bus website', chip: ['NYC Ultimate Party Bus', 'New York, USA'] },
];

export function Services() {
  const [on, setOn] = useState(0);
  const listRef = useTabIndicator(on);
  return (
    <section className="sec center" id="services">
      <div className="wrap">
        <h2 className="d rv">Services <span className="g">we offer</span></h2>
        <p className="sub">From a one-page offer to a full online store, we build what your business needs to get found and get booked.</p>
        <div className="tabs" role="tablist" aria-label="Services" ref={listRef}><i aria-hidden="true" />
          {PANELS.map((p, i) => (
            <button key={i} className={on === i ? 'on' : undefined} role="tab" id={'st' + i} aria-selected={on === i}
              aria-controls={'sp' + i} tabIndex={on === i ? 0 : -1} onClick={() => setOn(i)} onKeyDown={onTabKeys}>{p.tab}</button>
          ))}
        </div>
        {PANELS.map((p, i) => (
          <div key={i} className={'panel' + (on === i ? ' on' : '')} id={'sp' + i} role="tabpanel" aria-labelledby={'st' + i}>
            <div>
              <div className="k">{p.k}</div>
              <h3 className="d">{p.h} <span className="box"><span>{p.box}</span></span></h3>
              <p>{p.p}</p>
              <ul className="ticks">{p.ticks.map((t) => <li key={t}>{t}</li>)}</ul>
              <a className="btn hot" href="#contact">Start your project</a>
            </div>
            <div className="stage"><div className="orb" />
              <Laptop img={p.img} alt={p.alt} sizes={SIZES_STAGE} lazy={i > 0} />
              <div className="chip"><b>{p.chip[0]}</b>{p.chip[1]}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
