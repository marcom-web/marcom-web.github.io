import { useEffect, useRef, useState } from 'react';
import { CATS, SITE, WORK } from '../data.jsx';
import { ArrowUpRight } from '../icons.jsx';
import { Laptop } from './Services.jsx';

const SIZES_CARD = '(max-width:640px) 86vw, (max-width:1080px) 44vw, 340px';
const FILTERS = [['all', 'All work', WORK.length], ...Object.entries(CATS).map(([k, c]) => [k, c.label, WORK.filter((w) => w.n === k).length])];

export function Work() {
  const [f, setF] = useState('all');
  const [open, setOpen] = useState(false);
  const cards = useRef([]);
  const limited = f === 'all' && !open;
  // after "Show all work", move keyboard focus to the first newly revealed card
  useEffect(() => { if (open) cards.current[6]?.focus({ preventScroll: true }); }, [open]);
  return (
    <section className="work center" id="work">
      <div className="wrap">
        <h2 className="d rv">Websites we've built for <span className="g">real businesses</span></h2>
        <p className="sub">23 live websites for real businesses. Pick your industry and see what we have built for businesses like yours.</p>
        <div className="filters" id="filters">
          {FILTERS.map(([k, label, n]) => (
            <button key={k} className={f === k ? 'on' : undefined} aria-pressed={f === k} onClick={() => setF(k)}>{label}<sup>{n}</sup></button>
          ))}
        </div>
        <div className={'grid' + (limited ? ' limited' : '')} id="grid">
          {WORK.map((w, i) => (
            <a key={w.url} ref={(el) => (cards.current[i] = el)}
              className={'card' + (i >= 6 ? ' extra' : '') + (f !== 'all' && w.n !== f ? ' hide' : '')}
              href={w.url} target="_blank" rel="noopener">
              <div className="tile" style={{ '--h': CATS[w.n].h }}>
                <span className="ind">{CATS[w.n].label}</span>
                {w.n === 'stores' && <span className="shop">Online store</span>}
                <Laptop img={w.img} alt={w.name + ' website'} sizes={SIZES_CARD} />
              </div>
              <div className="cinfo"><div><h3>{w.name}</h3><p>{w.loc}</p></div><span className="go"><ArrowUpRight /></span></div>
            </a>
          ))}
        </div>
        <div className="moreRow" id="moreRow" hidden={!limited}>
          <button className="btn dark" id="showAll" type="button" aria-expanded={open} aria-controls="grid"
            onClick={() => setOpen(true)}>
            Show all work<sup>{WORK.length}</sup>
          </button>
        </div>
      </div>
    </section>
  );
}

export function Rock() {
  return (
    <section className="rock">
      <div className="inner">
        <span className="shape s1" /><span className="shape s2" />
        <div className="wrap">
          <div>
            <h2 className="d">We build<br />your next<br /><span className="box"><span>big win</span></span></h2>
            <p>Tell us about your business and we'll come back with a plan, a timeline and a clear price.</p>
            <div className="ctas">
              <a className="btn dark" href="#contact">Start your project</a>
              <a className="btn white" href={'tel:' + SITE.phone}>Call {SITE.phoneLabel}</a>
            </div>
          </div>
          <Laptop img="beyond" alt="Beyond Vision Design website" sizes="(max-width:900px) min(600px,92vw), 560px" />
        </div>
      </div>
    </section>
  );
}
