// The 3D street hero: 56 pre-rendered frames of a camera moving past client shops, drawn on a
// <canvas> and scrubbed by scroll. Ends at an empty shop where visitors type their business name.
import { useEffect, useRef, useState } from 'react';
import { STREET, waHello } from '../data.jsx';
import { bus, track } from '../hooks.js';

const N0 = 56;          // frames rendered
const FW = 1280, FH = 720; // frame size the camera maths is calibrated in
const SHOP = { x: 416, y: 376, w: 360, h: 196 }; // the empty shop's screen in the last frame

/** Picks how much work the street does on this device. */
function profile() {
  const nav = navigator;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const saveData = !!nav.connection?.saveData;
  const slow = (nav.deviceMemory && nav.deviceMemory <= 2) || (nav.hardwareConcurrency && nav.hardwareConcurrency <= 2) || saveData
    || /(^|-)2g$/.test(nav.connection?.effectiveType || '');
  return { reduce, light: slow, saveData };
}

function startStreet(root, api) {
  const $ = (s) => root.querySelector(s);
  const film = root, cv = $('canvas'), c = cv.getContext('2d', { alpha: false });
  const hero = $('.st-hero'), cap = $('.st-cap'), capName = $('.st-cap b'), capLink = $('.st-cap a');
  const end = $('.st-end'), route = $('.st-route'), fill = $('.st-route .fill'), dot = $('.st-route .dot'), stops = [...root.querySelectorAll('.st-route .stop')];
  const { light } = profile();
  const ST = light ? 2 : 1;                       // slow devices load every second frame
  const N = Math.ceil((N0 - 1) / ST) + 1;
  const SPAN = (N0 - 1) / (N - 1);            // source frames between two loaded frames
  const idx = (i) => Math.round(i * SPAN);    // evenly spaced, always ending on the last frame
  let W = 0, H = 0, port = false, dir = 'fd';
  const im = Array(N).fill(null);
  let running = false, raf = 0, dirty = true, drawn = -9, lastP = -1;

  const size = () => {
    const cw = cv.clientWidth || innerWidth, ch = cv.clientHeight || innerHeight;
    const d = Math.min(devicePixelRatio || 1, 2, 2400 / cw);   // sharp on hi-dpi, capped for speed
    W = cv.width = Math.round(cw * d); H = cv.height = Math.round(ch * d);
    port = ch > cw;
    // big or high-density screens get the 1920px frames (unless the visitor saves data / device is slow)
    const want = !light && !profile().saveData && Math.max(W / FW, H / FH) * 1.075 > 1.25 ? 'hd' : 'fd';
    if (want !== dir) { dir = want; im.fill(null); queue(); }
    c.imageSmoothingEnabled = true;
    dirty = true;
  };

  // load frames coarse to fine (every 8th, then 4th, 2nd...) so scrubbing works early
  let order = [], q = 0, inflight = 0, gen = 0;
  const queue = () => {
    const seen = new Set(); order = [];
    for (const s of [8, 4, 2, 1]) for (let i = 0; i < N; i += s) if (!seen.has(i)) { seen.add(i); order.push(i); }
    if (!seen.has(N - 1)) order.push(N - 1);
    q = 0; gen++; for (let k = 0; k < 4; k++) next();
  };
  const next = () => {
    if (q >= order.length || inflight >= 4) return;
    const i = order[q++], g = new Image(), my = gen, d = dir;
    inflight++;
    const done = () => { inflight--; if (my === gen) { im[i] = g; dirty = true; } next(); };
    g.onload = () => (g.decode ? g.decode().then(done, done) : done());
    g.onerror = () => { inflight--; next(); };
    g.src = `/street/${d}-${String(idx(i)).padStart(3, '0')}.webp`;
  };

  // frame geometry: everything is computed in 1280x720 frame units, whatever file size is loaded
  let K = 1;
  const geo = () => { K = Math.max(W / FW, H / FH) * 1.075; const w = FW * K, h = FH * K; return [w, h]; };
  const put = (g, ox, a) => {
    const [w, h] = geo();
    c.globalAlpha = a;
    c.drawImage(g, (W - w) / 2 + (port ? (w - W) * 0.065 : 0) + ox, (H - h) * (port ? 0.62 : 0.42), w, h);
  };
  const near = (i) => { for (let k = 0; k < N; k++) { if (im[i - k]) return i - k; if (im[i + k]) return i + k; } return -1; };

  // the visitor's business name painted onto the empty shop's screen
  let signKey = '', sign = null;
  const drawSign = (x, dx) => {
    const NM = api.name;
    if (!NM || x < N - 1.7 || !im[N - 1]) return;
    const [w, h] = geo();
    const i = Math.floor(x), f = x - i, sh = i >= N - 1 ? 0 : (1 - f) * dx;
    const X = (W - w) / 2 + (port ? (w - W) * 0.065 : 0) + sh, Y = (H - h) * (port ? 0.62 : 0.42);
    const vl = Math.round(-X / K / 8) * 8, vr = Math.round((W - X) / K / 8) * 8, key = NM + '|' + vl + '|' + vr;
    if (key !== signKey) {
      signKey = key;
      const s = 2; // draw the sign at 2x so it stays crisp
      sign = sign || document.createElement('canvas');
      sign.width = SHOP.w * s; sign.height = SHOP.h * s;
      const o = sign.getContext('2d');
      o.setTransform(s, 0, 0, s, 0, 0);
      const gr = o.createLinearGradient(8, -8, 360, 202);
      gr.addColorStop(0, 'rgb(237,88,70)'); gr.addColorStop(1, 'rgb(235,176,121)');
      o.fillStyle = gr; o.filter = 'blur(5px)'; o.fillRect(10, 18, SHOP.w - 20, SHOP.h - 36); o.filter = 'none';
      const L0 = Math.max(436, vl + 24), R0 = Math.min(766, vr - 24), mw = (R0 - L0) * 0.88, cx = (L0 + R0) / 2 - SHOP.x;
      const ws = NM.split(/\s+/);
      let fs = 64, L = [NM];
      const fit = () => { o.font = `700 ${fs}px Sora,system-ui,sans-serif`; return Math.max(...L.map((l) => o.measureText(l).width)); };
      if (fit() > mw && ws.length > 1) {
        let best = [NM], bw = 1e9;
        for (let j = 1; j < ws.length; j++) { L = [ws.slice(0, j).join(' '), ws.slice(j).join(' ')]; const m = fit(); if (m < bw) { bw = m; best = L; } }
        L = best;
      }
      while (fit() > mw && fs > 12) fs *= 0.92;
      const lh = fs * 1.05, ty = SHOP.h / 2 - (L.length * lh) / 2 + lh * 0.5 - 14;
      o.textAlign = 'center'; o.textBaseline = 'middle'; o.fillStyle = '#fff6ef';
      o.shadowColor = 'rgba(120,20,0,.35)'; o.shadowBlur = 10;
      L.forEach((l, j) => o.fillText(l, cx, ty + j * lh));
      o.shadowBlur = 0; o.font = '600 15px "Plus Jakarta Sans",system-ui,sans-serif'; o.fillStyle = 'rgba(255,246,239,.92)';
      o.fillText('Now open, 24/7', cx, ty + (L.length - 1) * lh + lh * 0.5 + 22);
    }
    c.globalAlpha = Math.min(1, (x - (N - 1.7)) / 0.6);
    c.drawImage(sign, X + SHOP.x * K, Y + SHOP.y * K, SHOP.w * K, SHOP.h * K);
    c.globalAlpha = 1;
  };

  const prog = () => { const r = film.getBoundingClientRect(); return Math.max(0, Math.min(1, -r.top / (r.height - innerHeight))); };
  let p = prog(), cur = -1, lt = 0;
  const step = (ts) => {
    if (!running) return;
    raf = requestAnimationFrame(step);
    const dt = Math.min(64, ts - (lt || ts)) || 16; lt = ts;
    const t = prog();
    // short glide: smooth but not laggy (shorter when the page's smooth scroll is already easing)
    p += (t - p) * (1 - Math.exp(-dt / (document.documentElement.classList.contains('lenis') ? 50 : 140)));
    if (Math.abs(t - p) < 0.00003) p = t;
    const u = Math.max(0, Math.min(1, (p - 0.04) / 0.84)), x = u * (N - 1);
    if (!dirty && Math.abs(x - drawn) < 0.002 && Math.abs(p - lastP) < 0.0003) return;
    dirty = false; drawn = x; lastP = p;
    const i = Math.floor(x), f = x - i, a = im[i], b = im[Math.min(N - 1, i + 1)];
    const [w] = geo(), dx = (w / 1.075 / 19.3) * (37 / (N0 - 1)) * SPAN;
    if (a && b) {
      // one sharp frame panned with the camera; a quick blend only right at the swap
      const bw = light ? (f < 0.5 ? 0 : 1) : Math.max(0, Math.min(1, (f - 0.42) / 0.16)), bs = bw * bw * (3 - 2 * bw);
      if (bs < 0.999) put(a, -f * dx, 1);
      if (bs > 0.001) put(b, (1 - f) * dx, bs < 0.999 ? bs : 1);
    } else { const n = near(i); if (n >= 0) put(im[n], 0, 1); }
    c.globalAlpha = 1;
    drawSign(x, dx);
    // overlays
    hero.style.opacity = Math.max(0, 1 - p * 11); hero.style.visibility = p > 0.1 ? 'hidden' : '';
    const e = Math.max(0, Math.min(1, (p - 0.88) * 12));
    end.style.opacity = e; end.style.visibility = e < 0.02 ? 'hidden' : 'visible'; end.style.transform = `translateY(${(1 - e) * 24}px)`;
    const on = p > 0.1 && p < 0.82, m = Math.max(0, Math.min(5, Math.round((-1.4 + 38.2 * u + (port ? 0 : 0.6)) / 5.9)));
    cap.style.opacity = on ? 1 : 0; cap.style.visibility = on ? 'visible' : 'hidden';
    if (m !== cur) { cur = m; capName.textContent = STREET[m][0]; capLink.href = STREET[m][1]; }
    route.style.opacity = p > 0.09 && p < 0.97 ? 1 : 0;
    fill.style.transform = `scaleX(${u})`; dot.style.left = u * 100 + '%';
    stops.forEach((s) => s.classList.toggle('on', u >= +s.dataset.u - 0.012));
  };

  // only animate while the street is on screen and the tab is visible
  let inView = true;
  const play = () => { if (!running && inView && !document.hidden) { running = true; lt = 0; dirty = true; raf = requestAnimationFrame(step); } };
  const pause = () => { running = false; cancelAnimationFrame(raf); };
  const io = new IntersectionObserver(([en]) => { inView = en.isIntersecting; inView ? play() : pause(); });
  io.observe(film);
  const vis = () => (document.hidden ? pause() : play());
  document.addEventListener('visibilitychange', vis);
  const onResize = () => { size(); dirty = true; };
  addEventListener('resize', onResize);
  api.redraw = () => { dirty = true; };

  size();
  // the first frame right away (replaces the tiny blurred poster), the rest once the page has loaded
  const boot = () => { if (!order.length) queue(); };
  if (document.readyState === 'complete') boot();
  else { const g = new Image(); g.onload = () => { if (!im[0] && dir === 'fd') { im[0] = g; dirty = true; } }; g.src = '/street/fd-000.webp'; addEventListener('load', boot, { once: true }); }
  play();
  root.classList.add('ready');
  return () => { pause(); io.disconnect(); document.removeEventListener('visibilitychange', vis); removeEventListener('resize', onResize); };
}

export function StreetHero({ trade }) {
  const ref = useRef(null);
  const api = useRef({ name: '', redraw: () => {} });
  const [name, setName] = useState('');
  const [still, setStill] = useState(false);

  useEffect(() => {
    if (profile().reduce) { setStill(true); return undefined; }
    return startStreet(ref.current, api.current);
  }, []);

  const onName = (e) => {
    const v = e.target.value.slice(0, 26);
    setName(v.trim());
    api.current.name = v.trim();
    api.current.redraw();
    bus.dispatchEvent(new CustomEvent('biz', { detail: v.trim() }));
    if (v.trim() && !api.current.tracked) { api.current.tracked = true; track('name_on_street'); }
  };

  return (
    <section className={'street' + (still ? ' still' : '')} id="top" ref={ref} aria-label="A street of client websites">
      <div className="st-stage">
        <canvas aria-hidden="true" />
        <div className="st-hero">
          <a className="deal" href="#pricing">Christmas prices: websites from <b>$250</b> <s>$599</s></a>
          <h1>Put your {trade ? trade.h1w + ' ' : ''}business on the <span className="gt">busiest street</span> in the world</h1>
          <p>{trade ? trade.sub : 'The internet. We build your website, bring people to the door and keep you open 24/7.'}</p>
          <div className="ctas">
            <a className="btn btn-lg" href="#contact">Claim your spot</a>
            <a className="btn btn-lg btn-light" href={waHello(trade?.noun)} target="_blank" rel="noopener">Chat on WhatsApp</a>
          </div>
          <ul className="trust">
            <li>See your design before we build</li>
            <li>Unlimited design revisions</li>
            <li>Built for phones first</li>
          </ul>
          <span className="st-hint" aria-hidden="true">Scroll down the street</span>
        </div>
        <div className="st-route" aria-hidden="true">
          <div className="line"><b className="fill" />
            {STREET.map(([, , short, u]) => <span key={short} className="stop" style={{ left: u * 100 + '%' }} data-u={u}><em>{short}</em></span>)}
            <span className="stop me" style={{ left: '100%' }} data-u="1"><em>Your spot</em></span>
            <i className="dot" />
          </div>
        </div>
        <div className="st-cap">
          <b>{STREET[0][0]}</b>
          <a className="btn btn-sm" href={STREET[0][1]} target="_blank" rel="noopener">Visit their site</a>
        </div>
        <div className="st-end">
          <h2>{name ? `${name} is open for business` : 'This spot is yours'}</h2>
          <p>Type your business name and watch it go up on the street.</p>
          <div className="st-name">
            <input maxLength={26} placeholder="Your business name" autoComplete="organization" aria-label="Your business name" onInput={onName} />
            <a className="btn btn-lg" href="#contact">Claim it, from $250</a>
          </div>
        </div>
      </div>
    </section>
  );
}
