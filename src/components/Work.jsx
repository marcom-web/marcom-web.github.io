import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { CATS, WORK } from '../data.jsx';
import { ArrowUpRight } from '../icons.jsx';
import { smooth } from '../motion.js';
import { Split } from './Split.jsx';

/** A website screenshot in a simple browser frame. */
export function Shot({ img, alt, sizes, lazy = true }) {
  return (
    <div className="shot">
      <div className="shot-bar" aria-hidden="true"><i /><i /><i /></div>
      <img src={`/${img}.webp`} srcSet={`/${img}-640.webp 640w, /${img}.webp 960w`} sizes={sizes}
        width="960" height="600" alt={alt} loading={lazy ? 'lazy' : undefined} decoding="async" />
    </div>
  );
}

/**
 * Horizontal slider built on native scroll-snap: swipes like a native list on phones,
 * with arrow buttons, dots and arrow keys on every screen.
 */
export function Slider({ label, children, className = '', resetKey }) {
  const track = useRef(null);
  const [pages, setPages] = useState(1);
  const [page, setPage] = useState(0);
  const [edge, setEdge] = useState([true, false]);
  const measure = () => {
    const t = track.current;
    if (!t) return;
    const n = Math.max(1, Math.ceil((t.scrollWidth - 4) / t.clientWidth));
    setPages(n);
    const max = t.scrollWidth - t.clientWidth;
    setPage(max > 0 ? Math.round((t.scrollLeft / max) * (n - 1)) : 0);
    setEdge([t.scrollLeft < 4, t.scrollLeft > max - 4]);
  };
  useEffect(() => {
    const t = track.current;
    measure();
    t.scrollTo({ left: 0 });
    let raf = 0;
    const on = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(measure); };
    t.addEventListener('scroll', on, { passive: true });
    const ro = new ResizeObserver(on); ro.observe(t);
    return () => { t.removeEventListener('scroll', on); ro.disconnect(); cancelAnimationFrame(raf); };
  }, [resetKey]);
  const go = (d) => {
    const t = track.current;
    const card = t.querySelector(':scope > *:not([hidden])');
    const stepW = card ? card.getBoundingClientRect().width + parseFloat(getComputedStyle(t).columnGap || 0) : t.clientWidth;
    const per = Math.max(1, Math.floor((t.clientWidth + 1) / stepW));
    t.scrollBy({ left: d * per * stepW, behavior: 'smooth' });
  };
  const toPage = (i) => { const t = track.current; t.scrollTo({ left: (i / Math.max(1, pages - 1)) * (t.scrollWidth - t.clientWidth), behavior: 'smooth' }); };
  const keys = (e) => { if (e.key === 'ArrowRight') { e.preventDefault(); go(1); } if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); } };
  return (
    <div className={'slider ' + className}>
      <div className="slider-track" ref={track} tabIndex={0} role="region" aria-label={label} onKeyDown={keys}>{children}</div>
      <div className="slider-nav">
        <div className="dots" role="tablist" aria-label={label + ' pages'}>
          {Array.from({ length: pages }, (_, i) => (
            <button key={i} type="button" role="tab" aria-selected={i === page} aria-label={`Page ${i + 1} of ${pages}`} onClick={() => toPage(i)} />
          ))}
        </div>
        <div className="arrows">
          <button type="button" className="arrow" aria-label="Previous" disabled={edge[0]} onClick={() => go(-1)}><svg viewBox="0 0 24 24"><path d="M15 18l-6-6 6-6" /></svg></button>
          <button type="button" className="arrow" aria-label="Next" disabled={edge[1]} onClick={() => go(1)}><svg viewBox="0 0 24 24"><path d="M9 18l6-6-6-6" /></svg></button>
        </div>
      </div>
    </div>
  );
}

const FILTERS = [['all', 'All work', WORK.length], ...Object.entries(CATS).map(([k, c]) => [k, c.label, WORK.filter((w) => w.n === k).length])];
const SIZES = '(max-width:640px) 82vw, (max-width:1080px) 44vw, 380px';

export function Work({ focus }) {
  const [f, setF] = useState(focus && focus !== 'all' ? focus : 'all');
  const [sel, setSel] = useState(null);
  const cards = useRef([]);
  const list = WORK.map((w, i) => [w, i]).filter(([w]) => f === 'all' || w.n === f);
  // a normal click opens the details popup; ctrl/cmd/middle-click still open the site in a new tab
  const openDetails = (e, i) => {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    setSel(i);
  };
  return (
    <section className="sec work" id="work">
      <div className="wrap">
        <div className="head rv">
          <p className="eyebrow">Our work</p>
          <h2><Split>{`${WORK.length} live websites for real businesses`}</Split></h2>
          <p>Every shop on the street, and plenty more. Pick your industry and see what we built for businesses like yours.</p>
        </div>
        <div className="chips" role="group" aria-label="Filter by industry">
          {FILTERS.map(([k, label, n]) => (
            <button key={k} type="button" className="chip" aria-pressed={f === k} onClick={() => setF(k)}>{label}<sup>{n}</sup></button>
          ))}
        </div>
        <Slider label="Client websites" className="work-slider" resetKey={f}>
          {list.map(([w, i]) => (
            <a key={w.url} ref={(el) => (cards.current[i] = el)} className="wcard tilt" href={w.url} target="_blank" rel="noopener"
              aria-haspopup="dialog" onClick={(e) => openDetails(e, i)} style={{ '--h': CATS[w.n].h }}>
              <Shot img={w.img} alt={w.name + ' website'} sizes={SIZES} />
              <div className="wcard-info">
                <div><span className="tag">{CATS[w.n].label}</span><h3>{w.name}</h3><p>{w.loc}</p></div>
                <span className="go" aria-hidden="true"><ArrowUpRight /></span>
              </div>
            </a>
          ))}
        </Slider>
      </div>
      <ProjectModal index={sel} onClose={() => { cards.current[sel]?.focus({ preventScroll: true }); setSel(null); }} />
    </section>
  );
}

/** Details popup for one portfolio project, with a "Visit the website" button. */
function ProjectModal({ index, onClose }) {
  const show = index !== null;
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const last = useRef(0);
  if (show) last.current = index;
  const w = WORK[last.current];
  const cat = CATS[w.n];
  const card = useRef(null);
  const visit = useRef(null);
  const domain = w.url.replace(/^https?:\/\//, '').replace(/\/$/, '');

  useEffect(() => {
    if (!show) return undefined;
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = 'hidden';
    smooth.stop(); // the page behind the popup must not scroll
    const t = setTimeout(() => visit.current?.focus({ preventScroll: true }), 60);
    const onKey = (e) => {
      if (e.key === 'Escape') return onClose();
      if (e.key !== 'Tab') return undefined;
      const f = [...card.current.querySelectorAll('a[href],button')];
      const first = f[0], end = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); end.focus(); }
      else if (!e.shiftKey && document.activeElement === end) { e.preventDefault(); first.focus(); }
      return undefined;
    };
    addEventListener('keydown', onKey);
    return () => { clearTimeout(t); html.style.overflow = prev; smooth.start(); removeEventListener('keydown', onKey); };
  }, [show]);

  if (!mounted) return null;
  return createPortal(
    <div className={'modal' + (show ? ' show' : '')} role="dialog" aria-modal="true" aria-labelledby="pmTitle" aria-hidden={!show}
      onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal-card" data-lenis-prevent="" ref={card} style={{ '--h': cat.h }}>
        <button className="x" type="button" aria-label="Close" onClick={onClose}>&times;</button>
        <div className="modal-shot">{show && <Shot img={w.img} alt={w.name + ' website'} sizes="(max-width:820px) 90vw, 520px" lazy={false} />}</div>
        <div className="modal-body">
          <div className="tags"><span className="tag">{cat.label}</span><span className="tag tag-plain">{w.kind}</span></div>
          <h3 id="pmTitle">{w.name}</h3>
          <p className="loc">{w.loc}</p>
          <p>{w.desc}</p>
          <dl>
            <dt>Type</dt><dd>{w.kind}</dd>
            <dt>Industry</dt><dd>{cat.label}</dd>
            <dt>Website</dt><dd>{domain}</dd>
          </dl>
          <div className="ctas">
            <a className="btn" ref={visit} href={w.url} target="_blank" rel="noopener">Visit the website <ArrowUpRight /></a>
            <button className="btn btn-secondary" type="button" onClick={onClose}>Close</button>
          </div>
          <p className="small">Want a site like this? <a href="#contact" onClick={onClose}>Start your project</a></p>
        </div>
      </div>
    </div>,
    document.body,
  );
}
