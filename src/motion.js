// Motion layer: smooth inertia scrolling, 3D card tilt and scroll-linked 3D.
// Everything here is progressive: the page works the same without it, and none of it
// runs for visitors who ask for reduced motion.
import { useEffect } from 'react';

const reduced = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = () => matchMedia('(hover: hover) and (pointer: fine)').matches;

/** The running smooth scroller (Lenis), or null. Popups call smooth.stop() / smooth.start(). */
export const smooth = {
  lenis: null,
  stop() { this.lenis?.stop(); },
  start() { this.lenis?.start(); },
};

/**
 * Smooth, weighted wheel scrolling (the page glides to a stop instead of jumping).
 * Uses Lenis, which keeps the browser's native scroll, so the sticky globe story,
 * scroll events and IntersectionObservers keep working. Loaded after the page's `load`
 * event so it never competes with the first paint. Touch screens keep native scrolling.
 */
export function useSmoothScroll() {
  useEffect(() => {
    if (reduced()) return undefined;
    let dead = false;
    const boot = () => import('lenis').then(({ default: Lenis }) => {
      if (dead) return;
      const lenis = new Lenis({
        lerp: 0.085,                                       // each frame closes 8.5% of the gap: a soft, even glide
        smoothWheel: true,
        wheelMultiplier: 0.9,
        anchors: true,                                     // # links glide too (Lenis honours scroll-padding-top for the header)
        autoRaf: true,
      });
      smooth.lenis = lenis;
    });
    if (document.readyState === 'complete') boot();
    else addEventListener('load', boot, { once: true });
    return () => { dead = true; removeEventListener('load', boot); smooth.lenis?.destroy(); smooth.lenis = null; };
  }, []);
}

/**
 * 3D tilt on hover for every `.tilt` element (portfolio cards, plans, industry tiles...).
 * The card leans towards the pointer (max 7°), lifts a little and a soft light follows the cursor.
 * Values are eased in JS, so it doesn't fight the CSS reveal transitions. Mouse/trackpad only.
 */
export function useTilt() {
  useEffect(() => {
    if (reduced() || !finePointer()) return undefined;
    const MAX = 7, LIFT = -6;
    const live = new Map(); // element -> state
    let hot = null, raf = 0;

    const tick = () => {
      raf = 0;
      live.forEach((s, el) => {
        s.rx += (s.trx - s.rx) * 0.14; s.ry += (s.try - s.ry) * 0.14; s.ty += (s.tty - s.ty) * 0.14;
        el.style.setProperty('--rx', s.rx.toFixed(2) + 'deg');
        el.style.setProperty('--ry', s.ry.toFixed(2) + 'deg');
        el.style.setProperty('--ty', s.ty.toFixed(2) + 'px');
        const done = Math.abs(s.trx - s.rx) + Math.abs(s.try - s.ry) + Math.abs(s.tty - s.ty) < 0.02;
        if (done && el !== hot) { live.delete(el); el.classList.remove('tilting'); ['--rx', '--ry', '--ty', '--mx', '--my'].forEach((p) => el.style.removeProperty(p)); }
      });
      if (live.size) raf = requestAnimationFrame(tick);
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(tick); };
    const state = (el) => {
      if (!live.has(el)) live.set(el, { rx: 0, ry: 0, ty: 0, trx: 0, try: 0, tty: 0 });
      return live.get(el);
    };
    const leave = (el) => { const s = live.get(el); if (s) { s.trx = s.try = s.tty = 0; } el.classList.remove('tilting'); kick(); };

    const move = (e) => {
      const el = e.target.closest?.('.tilt');
      if (el !== hot) { if (hot) leave(hot); hot = el; }
      if (!el) return;
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      const s = state(el);
      s.trx = (0.5 - y) * MAX; s.try = (x - 0.5) * MAX; s.tty = LIFT;
      el.style.setProperty('--mx', (x * 100).toFixed(1) + '%');
      el.style.setProperty('--my', (y * 100).toFixed(1) + '%');
      el.classList.add('tilting');
      kick();
    };
    const out = (e) => { if (!e.relatedTarget && hot) { leave(hot); hot = null; } };
    document.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerout', out, { passive: true });
    return () => { document.removeEventListener('pointermove', move); document.removeEventListener('pointerout', out); cancelAnimationFrame(raf); };
  }, []);
}

/**
 * Scroll-linked 3D. Each `[data-s3d]` element gets two CSS variables, updated as it moves
 * through the screen:
 *   --p  0 → 1 while it rises into view (used to tip it up from a 3D lean)
 *   --q  -1 → 1 over its whole pass (used for parallax and rotation)
 * The CSS decides what to do with them. Default --p is 1, so without JS everything sits flat.
 */
export function useScroll3D() {
  useEffect(() => {
    if (reduced()) return undefined;
    const els = [...document.querySelectorAll('[data-s3d]')];
    if (!els.length) return undefined;
    const vis = new Set();
    let raf = 0;
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => (e.isIntersecting ? vis.add(e.target) : vis.delete(e.target)));
      on();
    }, { rootMargin: '20% 0px' });
    els.forEach((el) => io.observe(el));
    const run = () => {
      raf = 0;
      const H = innerHeight;
      // read every position first, then write, so the browser lays out once per frame
      const rects = [...vis].map((el) => [el, el.getBoundingClientRect()]);
      rects.forEach(([el, r]) => {
        const p = Math.max(0, Math.min(1, (H - r.top) / (H * 0.75))).toFixed(3);
        const q = Math.max(-1, Math.min(1, ((r.top + r.height / 2) - H / 2) / (H / 2 + r.height / 2))).toFixed(3);
        if (el._p !== p) { el._p = p; el.style.setProperty('--p', p); }
        if (el._q !== q) { el._q = q; el.style.setProperty('--q', q); }
      });
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(run); };
    addEventListener('scroll', on, { passive: true });
    addEventListener('resize', on);
    run();
    return () => { io.disconnect(); removeEventListener('scroll', on); removeEventListener('resize', on); cancelAnimationFrame(raf); };
  }, []);
}
