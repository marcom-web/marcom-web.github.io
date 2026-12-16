// The globe scroll story (loaded lazily, after the page's `load` event, so three.js never delays first paint).
// The stage numbers below are on the original timeline; pace() squeezes it so the hero and the zoom into
// the US happen in one scroll, then the cities, then the cards. Scroll share of each part:
//   0    – .18  hero fades while the globe turns and zooms into Richmond, TX and the US   (old 0 – .40)
//   .18  – .48  US client pins drop one by one, each with an arc from Texas              (old .40 – .66)
//   .48  – 1    every pin grows into a card with that client's website, settling into a grid (old .66 – 1)
// Everything is driven by one number, the scroll progress through the pinned section.
import {
  AdditiveBlending, BackSide, BufferGeometry, CanvasTexture, Euler, Float32BufferAttribute, Group, Mesh, MeshBasicMaterial,
  PerspectiveCamera, Points, PointsMaterial, QuadraticBezierCurve3, Quaternion, Scene, ShaderMaterial, SphereGeometry, Sprite,
  SpriteMaterial, TubeGeometry, Vector3, WebGLRenderer,
} from 'three';
import { HOME, MAPPED, US } from '../data.jsx';
import { landGrid } from './land.js';

const R = 2.4;
const clamp = (x) => (x < 0 ? 0 : x > 1 ? 1 : x);
const ease = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
const seg = (p, a, b) => ease((p - a) / (b - a));
const lerp = (a, b, t) => a + (b - a) * t;
const v3 = (lat, lon, r = R) => {
  const f = (90 - lat) * Math.PI / 180, t = (lon + 180) * Math.PI / 180;
  return new Vector3(-r * Math.sin(f) * Math.cos(t), r * Math.cos(f), r * Math.sin(f) * Math.sin(t));
};
const arc = (a, b) => {
  const mid = a.clone().add(b).multiplyScalar(0.5).normalize().multiplyScalar(R + a.distanceTo(b) * 0.42);
  return new QuadraticBezierCurve3(a, mid, b);
};
let glowTex;
const glow = () => glowTex || (glowTex = (() => {
  const cv = document.createElement('canvas'); cv.width = cv.height = 64;
  const x = cv.getContext('2d'), g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.3, 'rgba(255,255,255,.8)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = g; x.fillRect(0, 0, 64, 64); return new CanvasTexture(cv);
})());

/**
 * Starts the story inside `root` (the .story section). Returns a stop function, or null when WebGL
 * isn't available (the section then stays as a plain hero).
 * opts.still: draw one frame and don't animate (reduced motion).
 */
// Style writes go through css()/cssVar(), which skip values that haven't changed since the last frame.
// The loop runs every frame while the story is on screen; unchanged writes would still make the
// browser recheck styles, which is what costs smoothness on phones.
const memo = new WeakMap();
const css = (el, prop, v) => { let m = memo.get(el); if (!m) memo.set(el, (m = {})); if (m[prop] !== v) { m[prop] = v; el.style[prop] = v; } };
const cssVar = (el, prop, v) => { let m = memo.get(el); if (!m) memo.set(el, (m = {})); if (m[prop] !== v) { m[prop] = v; el.style.setProperty(prop, v); } };

export function startStory(root, { still = false, light = false } = {}) {
  // phones draw fewer dots at a lower pixel ratio: the globe looks the same at that size and boots faster
  const phone = matchMedia('(max-width: 700px)').matches;
  const $ = (s) => root.querySelector(s);
  const stage = $('.sg-stage'), canvas = $('.sg-gl'), pinsEl = $('.sg-pins'), hero = $('.sg-hero');
  const cities = $('.sg-cities'), rows = [...root.querySelectorAll('.sg-list li')], whead = $('.sg-whead');
  const cards = [...root.querySelectorAll('.sg-card')], dots = [...root.querySelectorAll('.sg-prog i')], hint = $('.sg-hint');

  let r;
  try { r = new WebGLRenderer({ canvas, antialias: !light && !phone, alpha: true, powerPreference: 'low-power' }); } catch { return null; }
  r.setPixelRatio(Math.min(devicePixelRatio || 1, light ? 1 : phone ? 1.5 : 1.75));

  const m = () => VW < 700;
  let VW = 0, VH = 0, mobile = false;
  const scene = new Scene(), cam = new PerspectiveCamera(26, 1, 0.05, 100);
  const g = new Group(); scene.add(g);
  g.add(new Mesh(new SphereGeometry(R * 0.995, 64, 64), new MeshBasicMaterial({ color: '#0E1620' })));

  // land as dots
  const pts = landGrid(light ? 1.15 : phone ? 1.05 : 0.85), pos = new Float32Array(pts.length * 3);
  pts.forEach(([la, lo], i) => { const v = v3(la, lo); pos[i * 3] = v.x; pos[i * 3 + 1] = v.y; pos[i * 3 + 2] = v.z; });
  const dg = new BufferGeometry(); dg.setAttribute('position', new Float32BufferAttribute(pos, 3));
  const dotsMat = new PointsMaterial({ color: '#D5DDE6', size: 0.018, transparent: true, opacity: 0.85 });
  g.add(new Points(dg, dotsMat));

  // red rim light
  g.add(new Mesh(new SphereGeometry(R * 1.02, 48, 48), new ShaderMaterial({
    transparent: true, side: BackSide, depthWrite: false,
    vertexShader: 'varying vec3 n; void main(){ n = normalize(normalMatrix*normal); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: 'varying vec3 n; void main(){ float a = pow(0.66 - dot(n, vec3(0,0,1.)), 4.); gl_FragColor = vec4(1., .33, .25, a*.7); }',
  })));

  const sprite = (p, s, color) => {
    const o = new Sprite(new SpriteMaterial({ map: glow(), color, depthWrite: false, transparent: true, blending: AdditiveBlending }));
    o.position.copy(p); o.scale.setScalar(s); g.add(o); return o;
  };
  const home = v3(HOME.lat, HOME.lon);
  const homeGlow = sprite(home, 0.5, '#FF493B');

  // one arc (and one travelling lead) per mapped client
  const usIdx = new Map(US.map((w, i) => [w.img, i]));
  const seen = new Set();
  const arcs = MAPPED.filter((w) => { const k = w.geo[0] + ',' + w.geo[1]; if (seen.has(k)) return false; seen.add(k); return true; }).map((w, i) => {
    const curve = arc(home, v3(w.geo[0], w.geo[1]));
    const mesh = new Mesh(new TubeGeometry(curve, 64, 0.0045, 6), new MeshBasicMaterial({ color: i % 3 ? '#FF493B' : '#FF795B', transparent: true, opacity: 0.9 }));
    g.add(mesh);
    const lead = sprite(curve.getPoint(0), 0.13, '#FFD2C4');
    return { w, curve, mesh, lead, us: usIdx.has(w.img), k: usIdx.get(w.img) ?? -1, off: (i * 0.137) % 1 };
  });

  // two poses: hero (globe rising from the bottom) and the US close-up
  const qHero = new Quaternion().setFromEuler(new Euler(-0.12, 0.1, 0));
  const qUS = (() => {
    const q1 = new Quaternion().setFromAxisAngle(new Vector3(0, 1, 0), -(-89 + 90) * Math.PI / 180);
    const q2 = new Quaternion().setFromAxisAngle(new Vector3(1, 0, 0), 37.5 * Math.PI / 180);
    return q2.multiply(q1);
  })();
  const qSpin = new Quaternion(), yAxis = new Vector3(0, 1, 0);

  // pins and map tags (HTML, so the text stays sharp)
  const MOBILE_TAGS = ['New York', 'Fort Worth', 'El Paso', 'Pompano Beach', 'Chicago area, IL'];
  const pinEls = US.map(() => { const i = document.createElement('i'); i.className = 'sg-pin'; pinsEl.append(i); return i; });
  const tagEls = US.map((w) => { if (!w.geo[2]) return null; const b = document.createElement('b'); b.className = 'sg-tag'; b.textContent = w.geo[2]; pinsEl.append(b); return b; });
  const homePin = document.createElement('i'); homePin.className = 'sg-pin home'; pinsEl.append(homePin);
  const homeTag = document.createElement('b'); homeTag.className = 'sg-tag home'; homeTag.textContent = HOME.label; pinsEl.append(homeTag);
  const tmp = new Vector3();
  const sc = (p) => { tmp.copy(p).applyMatrix4(g.matrixWorld).project(cam); return [(tmp.x + 1) / 2 * VW, (1 - tmp.y) / 2 * VH]; };
  const usPts = US.map((w) => v3(w.geo[0], w.geo[1]));

  // where the cards land: a grid under the "Our work" heading
  const slots = () => {
    const pad = mobile ? 20 : Math.min(72, VW * 0.05), W = Math.min(1200, VW - 2 * pad), cols = mobile ? 2 : 4, n = 8, gap = mobile ? 12 : 22;
    const w = (W - gap * (cols - 1)) / cols, top = whead.offsetTop + whead.offsetHeight + (mobile ? 16 : 28), rowsN = Math.ceil(n / cols);
    const meta = mobile ? 34 : 52, h = Math.min(w * (mobile ? 0.62 : 0.78) + meta, (VH - top - (mobile ? 90 : 56) - gap * (rowsN - 1)) / rowsN);
    const left = (VW - W) / 2;
    return US.map((_, i) => ({ x: left + (i % cols) * (w + gap), y: top + Math.floor(i / cols) * (h + gap), w, h, meta, show: i < n }));
  };
  let S = [], loaded = false;

  const resize = () => {
    VW = stage.clientWidth; VH = stage.clientHeight; mobile = m();
    r.setSize(VW, VH, false); cam.aspect = VW / VH; cam.fov = mobile ? 38 : 26; cam.updateProjectionMatrix();
    S = slots();
  };

  let time = 0;
  // new scroll progress -> original timeline (piecewise linear)
  const pace = (x) => (x < 0.18 ? (x / 0.18) * 0.4 : x < 0.48 ? 0.4 + ((x - 0.18) / 0.3) * 0.26 : 0.66 + ((x - 0.48) / 0.52) * 0.34);
  const draw = (pRaw) => {
    const p = pace(pRaw);
    if (stage.clientWidth !== VW || stage.clientHeight !== VH) resize();
    const z = seg(p, 0.16, 0.4), cityT = (p - 0.42) / 0.22, t = seg(p, 0.68, 0.94);
    // hero pose: the globe's top sits just under the hero text
    const half = 10 * Math.tan((cam.fov / 2) * Math.PI / 180), s0 = mobile ? 0.95 : 1.12;
    const topPx = Math.max(hero.offsetTop + hero.offsetHeight + (mobile ? 28 : 36), VH * 0.52);
    const y0 = (1 - (2 * topPx) / VH) * half - R * s0;
    qSpin.setFromAxisAngle(yAxis, still ? 0 : Math.sin(time * 0.12) * 0.1 * (1 - z));
    g.quaternion.copy(qHero).slerp(qUS, z).multiply(qSpin);
    g.position.set(0, lerp(y0, 0, z), 0); g.scale.setScalar(lerp(s0, 1, z));
    cam.position.set(0, 0, lerp(10, R + (mobile ? 3.6 : 3.05), z) - t * 0.4);
    cam.lookAt(0, 0, 0);
    if (z > 0 && !mobile) cam.setViewOffset(VW, VH, -VW * 0.13 * z, 0, VW, VH); else cam.clearViewOffset();
    dotsMat.size = lerp(0.018, mobile ? 0.016 : 0.014, z); dotsMat.opacity = lerp(0.85, 0.7, z);
    homeGlow.scale.setScalar(lerp(0.5, 0.16, z));

    css(hero, 'opacity', 1 - seg(p, 0.12, 0.24));
    css(hero, 'transform', `translateY(${-60 * seg(p, 0.12, 0.28)}px)`);
    css(hero, 'visibility', p > 0.26 ? 'hidden' : 'visible');
    if (hint) css(hint, 'opacity', 1 - seg(p, 0.02, 0.08));

    arcs.forEach((a) => {
      const shown = z < 0.5 ? 1 : (a.us ? ease(cityT * US.length - a.k) : 0);
      a.mesh.material.opacity = 0.9 * shown * (1 - t);
      a.mesh.geometry.setDrawRange(0, Math.floor(a.mesh.geometry.index.count * shown));
      const lt = (time * 0.22 + a.off) % 1, lo = still ? 0 : Math.sin(Math.PI * lt) * shown * (1 - t);
      a.lead.position.copy(a.curve.getPoint(1 - lt)); a.lead.material.opacity = lo; a.lead.visible = lo > 0.01; a.lead.scale.setScalar(lerp(0.13, 0.045, z));
    });

    const co = seg(p, 0.38, 0.46) * (1 - seg(p, 0.66, 0.74));
    css(cities, 'opacity', co); css(cities, 'visibility', co > 0.01 ? 'visible' : 'hidden');
    rows.forEach((el, i) => { const on = cityT * US.length - i; css(el, 'opacity', on > 0 ? Math.min(1, 0.25 + on) : 0.25); el.classList.toggle('new', on > 0 && on < 1.5); });

    css(r.domElement, 'opacity', 1 - t * 0.8);
    r.render(scene, cam);
    g.updateMatrixWorld(true);

    // pins and tags, with tags nudged so they never overlap or leave the screen
    const pinOp = seg(p, 0.38, 0.44) * (1 - seg(p, 0.7, 0.78));
    css(pinsEl, 'visibility', pinOp > 0.01 ? 'visible' : 'hidden');
    if (pinOp > 0.01) {
      const placed = [];
      const put = (el, x, y) => {
        const w = el.offsetWidth, h = el.offsetHeight;
        for (const [dx, dy] of [[14, -12], [-w - 14, -12], [14, 10], [-w - 14, 10], [-w / 2, -36], [-w / 2, 16]]) {
          const q = [x + dx, y + dy, w, h];
          if (q[0] > 6 && q[0] + w < VW - 6 && !placed.some((o) => q[0] < o[0] + o[2] + 4 && o[0] < q[0] + q[2] + 4 && q[1] < o[1] + o[3] + 3 && o[1] < q[1] + q[3] + 3)) {
            placed.push(q); css(el, 'transform', `translate(${q[0]}px,${q[1]}px)`); return true;
          }
        }
        return false;
      };
      const [hx, hy] = sc(home); placed.push([hx - 10, hy - 10, 20, 20]);
      css(homePin, 'transform', `translate(${hx}px,${hy}px)`); css(homePin, 'opacity', pinOp);
      css(homeTag, 'opacity', put(homeTag, hx, hy) ? pinOp : 0);
      US.forEach((w, i) => {
        const on = clamp(cityT * US.length - i) * pinOp, [x, y] = sc(usPts[i]);
        css(pinEls[i], 'transform', `translate(${x}px,${y}px)`); css(pinEls[i], 'opacity', on);
        const tg = tagEls[i]; if (!tg) return;
        const want = on > 0.01 && (!mobile || MOBILE_TAGS.includes(w.geo[2]));
        css(tg, 'opacity', want && put(tg, x, y) ? on : 0);
      });
    }

    // pins open into website cards
    css(whead, 'opacity', seg(p, 0.8, 0.92)); css(whead, 'visibility', p > 0.79 ? 'visible' : 'hidden');
    if (t > 0 && !loaded) { loaded = true; cards.forEach((c) => { const im = c.querySelector('img'); im.src = im.dataset.src; }); }
    cards.forEach((el, i) => {
      const s = S[i], ti = ease((t - i * 0.025) / 0.7);
      if (!s || !s.show || t <= 0) { css(el, 'visibility', 'hidden'); el.tabIndex = -1; return; }
      const [x, y] = sc(usPts[i]), w = lerp(16, s.w, ti), h = lerp(16, s.h, ti);
      css(el, 'visibility', 'visible');
      css(el, 'transform', `translate(${lerp(x - 8, s.x, ti)}px,${lerp(y - 8, s.y, ti)}px)`);
      css(el, 'width', w + 'px'); css(el, 'height', h + 'px'); css(el, 'opacity', Math.min(1, ti * 4));
      cssVar(el, '--shot', Math.max(0, h - s.meta) + 'px'); cssVar(el, '--ti', ti);
      el.tabIndex = ti > 0.98 ? 0 : -1; css(el, 'pointerEvents', ti > 0.98 ? 'auto' : 'none');
    });
    dots.forEach((el, i) => el.classList.toggle('on', p >= [0, 0.16, 0.4, 0.68][i]));
  };

  root.classList.add('live');
  if (still) { resize(); draw(0); const on = () => draw(0); addEventListener('resize', on); return () => removeEventListener('resize', on); }

  // progress through the pinned section, eased a little so wheel steps feel smooth
  const prog = () => { const b = root.getBoundingClientRect(); return clamp(-b.top / Math.max(1, b.height - innerHeight)); };
  let p = prog(), raf = 0, running = false, last = 0, inView = true;
  const step = (ts) => {
    if (!running) return;
    raf = requestAnimationFrame(step);
    const dt = Math.min(64, ts - (last || ts)) || 16; last = ts; time += dt / 1000;
    const target = prog();
    p += (target - p) * (1 - Math.exp(-dt / (document.documentElement.classList.contains('lenis') ? 40 : 110)));
    if (Math.abs(target - p) < 0.0001) p = target;
    draw(p);
  };
  const play = () => { if (!running && inView && !document.hidden) { running = true; last = 0; raf = requestAnimationFrame(step); } };
  const pause = () => { running = false; cancelAnimationFrame(raf); };
  const io = new IntersectionObserver(([e]) => { inView = e.isIntersecting; inView ? play() : pause(); });
  io.observe(root);
  const vis = () => (document.hidden ? pause() : play());
  document.addEventListener('visibilitychange', vis);
  resize(); draw(p); play();
  return () => { pause(); io.disconnect(); document.removeEventListener('visibilitychange', vis); r.dispose(); };
}
