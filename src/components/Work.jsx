import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { CATS, SITE, WORK } from '../data.jsx';
import { ArrowUpRight } from '../icons.jsx';
import { Laptop } from './Services.jsx';

const SIZES_CARD = '(max-width:640px) 86vw, (max-width:1080px) 44vw, 340px';
const FILTERS = [['all', 'All work', WORK.length], ...Object.entries(CATS).map(([k, c]) => [k, c.label, WORK.filter((w) => w.n === k).length])];

export function Work() {
  const [f, setF] = useState('all');
  const [open, setOpen] = useState(false);
  const cards = useRef([]);
  const [sel, setSel] = useState(null); // index of the project shown in the popup
  const limited = f === 'all' && !open;
  // a normal click opens the details popup; ctrl/cmd/middle-click still open the site in a new tab
  const openDetails = (e, i) => {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    setSel(i);
  };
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
              href={w.url} target="_blank" rel="noopener" aria-haspopup="dialog" onClick={(e) => openDetails(e, i)}>
              <div className="tile" style={{ '--h': CATS[w.n].h }}>
                <span className="ind">{CATS[w.n].label}</span>
                {w.n === 'stores' && <span className="shop">Online store</span>}
                <Laptop img={w.img} alt={w.name + ' website'} sizes={SIZES_CARD} />
              </div>
              <div className="cinfo"><div><h3>{w.name}</h3><p>{w.loc}</p></div><span className="go"><ArrowUpRight /></span></div>
            </a>
          ))}
        </div>
        <ProjectModal index={sel} onClose={() => { cards.current[sel]?.focus({ preventScroll: true }); setSel(null); }} />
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

/** Details popup for one portfolio project, with a "Visit the website" button. */
function ProjectModal({ index, onClose }) {
  const show = index !== null;
  const [mounted, setMounted] = useState(false); // portal only after hydration (not rendered on the server)
  useEffect(() => setMounted(true), []);
  const last = useRef(0); // keep showing the last project while the popup fades out
  if (show) last.current = index;
  const w = WORK[last.current];
  const cat = CATS[w.n];
  const card = useRef(null);
  const visit = useRef(null);
  const domain = w.url.replace(/^https?:\/\//, '').replace(/\/$/, '');

  useEffect(() => {
    if (!show) return;
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = 'hidden'; // stop the page scrolling behind the popup
    const t = setTimeout(() => visit.current?.focus({ preventScroll: true }), 60);
    const onKey = (e) => {
      if (e.key === 'Escape') return onClose();
      if (e.key !== 'Tab') return;
      // keep keyboard focus inside the popup
      const f = [...card.current.querySelectorAll('a[href],button')];
      const first = f[0], end = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); end.focus(); }
      else if (!e.shiftKey && document.activeElement === end) { e.preventDefault(); first.focus(); }
    };
    addEventListener('keydown', onKey);
    return () => { clearTimeout(t); html.style.overflow = prev; removeEventListener('keydown', onKey); };
  }, [show]);

  if (!mounted) return null;
  // rendered at the end of <body> so it sits above the header and every section
  return createPortal(
    <div className={'pm' + (show ? ' show' : '')} role="dialog" aria-modal="true" aria-labelledby="pmTitle" aria-hidden={!show}
      onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="pm-card" ref={card} style={{ '--h': cat.h }}>
        <button className="xclose" type="button" aria-label="Close" onClick={onClose}>&times;</button>
        <div className="pm-shot">
          {show && <Laptop img={w.img} alt={w.name + ' website'} sizes="(max-width:820px) 90vw, 520px" lazy={false} />}
        </div>
        <div className="pm-body">
          <div className="pm-tags"><span className="hl">{cat.label}</span><span>{w.kind}</span></div>
          <h3 id="pmTitle">{w.name}</h3>
          <p className="pm-loc">{w.loc}</p>
          <p className="pm-desc">{w.desc}</p>
          <dl className="pm-meta">
            <dt>Type</dt><dd>{w.kind}</dd>
            <dt>Industry</dt><dd>{cat.label}</dd>
            <dt>Location</dt><dd>{w.loc}</dd>
            <dt>Website</dt><dd>{domain}</dd>
          </dl>
          <div className="pm-acts">
            <a className="btn hot" ref={visit} href={w.url} target="_blank" rel="noopener">Visit the website <ArrowUpRight /></a>
            <button className="btn ghost" type="button" onClick={onClose}>Close</button>
          </div>
          <p className="pm-cta">Want a site like this? <a href="#contact" onClick={onClose}>Start your project</a></p>
        </div>
      </div>
    </div>,
    document.body,
  );
}
