// Page chrome: sale bar, snowfall, sticky header and the quick-contact rail.
import { useEffect, useRef, useState } from 'react';
import { SALE_ITEMS, SALE_TEXT, SITE } from '../data.jsx';
import { ChatIcon, Facebook, Globe, Instagram, Mail, Phone, Sparkle, WhatsApp } from '../icons.jsx';

export function SaleBar() {
  const loop = [0, 1, 2, 3].flatMap((r) => SALE_ITEMS.map(([icon, text], i) => (
    <span key={r + '-' + i}><i>{icon}</i> {text}</span>
  )));
  return (
    <a className="xbar" href="#pricing">
      <span className="sr">{SALE_TEXT}</span>
      <div className="xtrack" aria-hidden="true">{loop}</div>
    </a>
  );
}

export function Snow() {
  const ref = useRef(null);
  useEffect(() => {
    const c = ref.current;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const x = c.getContext('2d');
    let W, H, run = true, raf;
    const N = innerWidth < 640 ? 28 : 55;
    const size = () => { W = c.width = innerWidth; H = c.height = innerHeight; };
    size();
    const F = Array.from({ length: N }, () => ({
      x: Math.random() * W, y: Math.random() * H, r: Math.random() * 2.2 + 0.8,
      s: Math.random() * 0.6 + 0.35, d: Math.random() * Math.PI * 2, o: Math.random() * 0.5 + 0.35,
    }));
    const tick = () => {
      if (!run) return;
      x.clearRect(0, 0, W, H);
      for (const f of F) {
        f.d += 0.01; f.y += f.s; f.x += Math.sin(f.d) * 0.35;
        if (f.y > H + 5) { f.y = -5; f.x = Math.random() * W; }
        x.globalAlpha = f.o; x.beginPath(); x.arc(f.x, f.y, f.r, 0, 6.283); x.fillStyle = '#fff'; x.fill();
      }
      raf = requestAnimationFrame(tick);
    };
    const vis = () => { run = !document.hidden; if (run) raf = requestAnimationFrame(tick); };
    addEventListener('resize', size);
    document.addEventListener('visibilitychange', vis);
    raf = requestAnimationFrame(tick);
    return () => { run = false; cancelAnimationFrame(raf); removeEventListener('resize', size); document.removeEventListener('visibilitychange', vis); };
  }, []);
  return <canvas id="snow" ref={ref} aria-hidden="true" />;
}

const NAV = [['#services', 'Services'], ['#work', 'Our Work'], ['#pricing', 'Pricing'], ['#process', 'How we do it'], ['#faq', 'FAQ']];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(scrollY > 8);
    on();
    addEventListener('scroll', on, { passive: true });
    return () => removeEventListener('scroll', on);
  }, []);
  return (
    <header className={'nav' + (scrolled ? ' scrolled' : '')}>
      <div className="wrap">
        <div className="pill">
          <a href="#top" aria-label="Marcom Growth home"><img src="/logo.png" alt="Marcom Growth" width="122" height="27" /></a>
          <span className="sep" />
          {NAV.map(([href, label]) => <a key={href} className="l" href={href}>{label}</a>)}
        </div>
        <div className="acts">
          <a className="btn white" href={'tel:' + SITE.phone}>Call Now <ChatIcon /></a>
          <a className="btn hot" href="#contact">Get Started <Sparkle /></a>
        </div>
      </div>
    </header>
  );
}

export function Rail() {
  return (
    <nav className="rail" aria-label="Quick contact">
      <a href={'tel:' + SITE.phone} aria-label="Call"><Phone /></a>
      <a href={'https://wa.me/' + SITE.whatsapp} target="_blank" rel="noopener" aria-label="WhatsApp"><WhatsApp /></a>
      <a href={'mailto:' + SITE.email} aria-label="Email"><Mail /></a>
      <a href={SITE.instagram} target="_blank" rel="noopener" aria-label="Marcom Growth on Instagram"><Instagram /></a>
      <a href={SITE.facebook} target="_blank" rel="noopener" aria-label="Marcom Growth on Facebook"><Facebook /></a>
      <a href={SITE.web} target="_blank" rel="noopener" aria-label="marcomgrowth.com"><Globe /></a>
    </nav>
  );
}
