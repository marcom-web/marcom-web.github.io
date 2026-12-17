// The globe hero. The HTML (headline, client list, portfolio cards) is prerendered; the 3D globe
// and the scroll story start after the page has loaded (src/globe/story.js), so they never slow
// the first paint. Reduced-motion visitors get the hero with a still globe and no pinned scroll.
import { useEffect, useRef, useState } from 'react';
import { GRID, US, WORK, city, waHello } from '../data.jsx';
import { openProject } from '../hooks.js';

function profile() {
  const nav = navigator;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const light = (nav.deviceMemory && nav.deviceMemory <= 2) || (nav.hardwareConcurrency && nav.hardwareConcurrency <= 2)
    || !!nav.connection?.saveData;
  return { reduce, light };
}

export function GlobeHero({ trade }) {
  const ref = useRef(null);
  const [still, setStill] = useState(false);

  useEffect(() => {
    const { reduce, light } = profile();
    if (reduce) setStill(true);
    let stop = null, dead = false;
    // The 3D globe starts on the visitor's first scroll, touch, key or mouse move, or once the browser
    // is idle a few seconds after load, whichever comes first. Phones skip the timer and wait for the first
    // touch or scroll, so a visitor who only reads the hero never pays for WebGL. Until then a light CSS
    // globe stands in, and the story layers (cities, cards, pins) are not laid out at all.
    const EV = ['scroll', 'pointermove', 'pointerdown', 'touchstart', 'keydown', 'wheel'];
    let started = false, timer = 0;
    const boot = () => {
      if (started || dead) return;
      started = true; clear();
      ref.current?.classList.add('boot');
      import('../globe/story.js').then(({ startStory }) => {
        if (dead) return;
        stop = startStory(ref.current, { still: reduce, light });
        if (!stop) setStill(true); // no WebGL: keep the plain hero
      });
    };
    const clear = () => { EV.forEach((e) => removeEventListener(e, boot)); removeEventListener('load', arm); clearTimeout(timer); };
    const arm = () => { timer = setTimeout(() => (window.requestIdleCallback ? requestIdleCallback(boot, { timeout: 2000 }) : boot()), 3500); };
    EV.forEach((e) => addEventListener(e, boot, { once: true, passive: true }));
    const phone = matchMedia('(pointer: coarse), (max-width: 700px)').matches;
    if (!phone) { if (document.readyState === 'complete') arm(); else addEventListener('load', arm, { once: true }); }
    return () => { dead = true; clear(); stop?.(); };
  }, []);

  return (
    <section className={'story' + (still ? ' still' : '')} id="top" ref={ref} aria-label="Marcom Growth clients on a globe">
      <div className="sg-stage">
        <div className="sg-poster" aria-hidden="true"><i /></div>
        <canvas className="sg-gl" aria-hidden="true" />
        <div className="sg-pins" aria-hidden="true" />

        <div className="sg-hero">
          {trade
            ? <h1>Websites that win your next <span className="gt">{trade.h1w} customer.</span></h1>
            : <h1>From Texas to <span className="gt">your next customer.</span></h1>}
          <p>{trade ? trade.sub : 'Websites, SEO and AI automation for service businesses in the US, Canada, the UK and Australia.'}</p>
          <div className="ctas">
            <a className="btn btn-lg" href="#contact">Get a free quote</a>
            <a className="btn btn-lg btn-secondary" href={waHello(trade?.noun)} target="_blank" rel="noopener">Chat on WhatsApp</a>
          </div>
          <ul className="trust">
            <li>See your design before we build</li>
            <li>Unlimited design revisions</li>
            <li>Built for phones first</li>
          </ul>
        </div>
        <span className="sg-hint" aria-hidden="true">Scroll</span>

        <div className="sg-cities">
          <p className="eyebrow">Where we&rsquo;ve built</p>
          <h2><em>{US.length}</em> businesses across the US</h2>
          <p className="sg-note">Plus clients in Canada, the UK and Australia.</p>
          <ul className="sg-list">
            {US.map((w) => <li key={w.img}><b>{w.name}</b><span>{city(w)}</span></li>)}
          </ul>
        </div>

        <div className="sg-whead">
          <div><p className="eyebrow">Our work</p><h2>The websites <span className="gt">behind the pins.</span></h2></div>
        </div>
        <div className="sg-cards">
          {US.map((w, i) => (
            <a key={w.img} className="sg-card" href={w.url} tabIndex={i < GRID ? 0 : -1} aria-hidden={i >= GRID || undefined}
              onClick={(e) => { e.preventDefault(); openProject(WORK.indexOf(w)); }}>
              <span className="sg-shot"><img data-src={`/images/work/${w.img}-640.webp`} alt={w.name + ' website'} width="640" height="400" decoding="async" /></span>
              <span className="sg-meta"><b>{w.name}</b><span>{city(w)}</span></span>
            </a>
          ))}
        </div>
        <div className="sg-prog" aria-hidden="true"><i /><i /><i /><i /></div>
      </div>
      <span className="sg-anchor" id="work" aria-hidden="true" />
    </section>
  );
}
