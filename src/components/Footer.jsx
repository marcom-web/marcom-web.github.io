import { useEffect, useRef } from 'react';
import { SERVICE_OPTIONS, SITE, TRADES, waHello } from '../data.jsx';
import { bus, useLeadForm } from '../hooks.js';
import { Facebook, Instagram, Mail, Phone, WhatsApp } from '../icons.jsx';
import { Split } from './Split.jsx';

/** The Marcom chevron as a small 3D object: stacked layers give it depth, scroll turns it. */
function Mark3D() {
  return (
    <div className="m3d" data-s3d="" aria-hidden="true">
      <div className="m3d-obj">{Array.from({ length: 10 }, (_, i) => <i key={i} style={{ '--z': i }} />)}</div>
    </div>
  );
}

export function Social({ trade }) {
  const tiles = [
    ['wa', waHello(trade?.noun), <WhatsApp key="i" />, 'WhatsApp', SITE.whatsappLabel],
    ['ig', SITE.instagram, <Instagram key="i" />, 'Instagram', SITE.instagramLabel],
    ['fb', SITE.facebook, <Facebook key="i" />, 'Facebook', 'Marcom Growth'],
  ];
  return (
    <section className="sec social">
      <div className="wrap">
        <div className="head rv"><p className="eyebrow">Talk to us</p><h2><Split>Come say hi</Split></h2>
          <p>Ask a question, send your logo or just tell us your business name.</p></div>
        <div className="tiles">
          {tiles.map(([k, href, icon, h, sub]) => (
            <a key={k} className={'tile tilt tile-' + k + ' rv'} href={href} target="_blank" rel="noopener">{icon}<b>{h}</b><span>{sub}</span></a>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Contact({ trade }) {
  const { status, error, wa, onSubmit, reset } = useLeadForm('Contact', trade?.key);
  const form = useRef(null);
  useEffect(() => {
    // other parts of the page (pricing, finder, street sign) can pre-fill the form
    const svc = (e) => {
      const f = form.current; if (!f) return;
      if (e.detail.service) f.service.value = e.detail.service;
      if (e.detail.msg && !f.msg.value) f.msg.value = e.detail.msg;
    };
    const biz = (e) => { if (form.current) form.current.biz.value = e.detail; };
    bus.addEventListener('service', svc); bus.addEventListener('biz', biz);
    return () => { bus.removeEventListener('service', svc); bus.removeEventListener('biz', biz); };
  }, []);
  const sending = status === 'sending';
  return (
    <section className="contact" id="contact">
      <div className="wrap contact-grid">
        <div className="contact-intro rv">
          <Mark3D />
          <p className="eyebrow">Free quote</p>
          <h2><Split>Claim your spot</Split></h2>
          <p>Tell us about your business. We reply by WhatsApp, phone or email, whichever you prefer.</p>
          <ul className="lines">
            <li><a href={'tel:' + SITE.phone}><Phone />{SITE.phoneLabel}</a></li>
            <li><a href={waHello(trade?.noun)} target="_blank" rel="noopener"><WhatsApp />WhatsApp {SITE.whatsappLabel}</a></li>
            <li><a href={'mailto:' + SITE.email}><Mail />{SITE.email}</a></li>
          </ul>
        </div>
        <div className="form-card">
          {status === 'sent' ? (
            <div className="form-done" role="status">
              <span className="ok-icon" aria-hidden="true">✓</span>
              <h3>Thanks, your request is in</h3>
              <p>We’ll get back to you soon. Want a faster answer? Message us on WhatsApp.</p>
              <div className="ctas">
                {wa && <a className="btn" href={wa} target="_blank" rel="noopener">Continue on WhatsApp</a>}
                <button className="btn btn-secondary" type="button" onClick={reset}>Send another</button>
              </div>
            </div>
          ) : (
            <form ref={form} onSubmit={onSubmit} noValidate aria-describedby="formMsg">
              <div className="fields">
                <label>Your name<input name="name" autoComplete="name" required aria-invalid={error.includes('name') || undefined} /></label>
                <label>Business name<input name="biz" autoComplete="organization" placeholder={trade ? `Your ${trade.noun}` : undefined} /></label>
                <label>Phone or WhatsApp<input name="phone" type="tel" autoComplete="tel" inputMode="tel" aria-invalid={error.includes('phone') || undefined} /></label>
                <label>Email <small>(or just phone)</small><input name="email" type="email" autoComplete="email" aria-invalid={error.includes('email') || undefined} /></label>
                <label className="full">I need
                  <select name="service" defaultValue={trade?.goal === 'ecom' ? 'Online store' : trade?.goal === 'seo' ? 'SEO' : 'Website'}>
                    {SERVICE_OPTIONS.map((o) => <option key={o}>{o}</option>)}
                  </select>
                </label>
                <label className="full">Anything else?<textarea name="msg" rows="3" maxLength={1500} /></label>
                <label className="hp" aria-hidden="true">Leave this empty<input name="_hp" tabIndex={-1} autoComplete="off" /></label>
              </div>
              <p id="formMsg" className={'form-msg' + (error || status === 'error' ? ' bad' : '')} role="alert">
                {error || (status === 'error' && <>That didn’t send. Check your connection, or <a href={wa} target="_blank" rel="noopener">send it on WhatsApp instead</a>.</>)}
              </p>
              <button className="btn btn-lg btn-block" type="submit" disabled={sending} aria-busy={sending}>
                {sending ? <><span className="spin" aria-hidden="true" />Sending…</> : 'Get my free quote'}
              </button>
              <p className="small">Free and no obligation. By sending you agree to our <a href="/privacy.html">privacy policy</a>.</p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="ftr">
      <div className="wrap ftr-grid">
        <div>
          <img src="/logo.png" alt="Marcom Growth" width="160" height="35" loading="lazy" />
          <p>Websites, online stores, SEO and AI automation for service businesses across the US, Canada, the UK and Australia.</p>
        </div>
        <nav aria-label="Industries">
          <h3>Industries</h3>
          {Object.entries(TRADES).map(([k, t]) => <a key={k} href={`/${k}.html`}>{t.title}</a>)}
        </nav>
        <div>
          <h3>Contact</h3>
          <a href={'tel:' + SITE.phone}>{SITE.phoneLabel}</a>
          <a href={'mailto:' + SITE.email}>{SITE.email}</a>
          <a href={SITE.instagram} target="_blank" rel="noopener">Instagram</a>
          <a href={SITE.facebook} target="_blank" rel="noopener">Facebook</a>
          <a href="/privacy.html">Privacy policy</a>
        </div>
      </div>
      <div className="wrap ftr-base"><span>© 2026 Marcom Growth, {SITE.city}</span><a href="#top">Back to top ↑</a></div>
    </footer>
  );
}
