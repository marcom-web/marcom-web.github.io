import { useEffect, useRef, useState } from 'react';
import { SITE, waLink } from './data.jsx';

// ---------------- analytics and ad pixels ----------------
// IDs come from .env (see .env.example). Nothing loads until the visitor accepts cookies.
const ADS = {
  ga4: import.meta.env.VITE_GA4 || '',
  googleAds: import.meta.env.VITE_GOOGLE_ADS || '',
  googleAdsLabel: import.meta.env.VITE_GOOGLE_ADS_LABEL || '',
  metaPixel: import.meta.env.VITE_META_PIXEL || '',
  tiktok: import.meta.env.VITE_TIKTOK || '',
};
export const hasPixels = () => !!(ADS.ga4 || ADS.googleAds || ADS.metaPixel || ADS.tiktok);
let live = false;
const load = (u) => { const s = document.createElement('script'); s.async = true; s.src = u; document.head.append(s); };

export function startPixels() {
  if (live || typeof window === 'undefined') return;
  live = true;
  const g = ADS.ga4 || ADS.googleAds;
  if (g) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    if (ADS.ga4) window.gtag('config', ADS.ga4);
    if (ADS.googleAds) window.gtag('config', ADS.googleAds);
    load('https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(g));
  }
  if (ADS.metaPixel) {
    const f = (window.fbq = function fbq() { f.callMethod ? f.callMethod(...arguments) : f.queue.push(arguments); });
    f.push = f; f.loaded = true; f.version = '2.0'; f.queue = [];
    load('https://connect.facebook.net/en_US/fbevents.js');
    window.fbq('init', ADS.metaPixel); window.fbq('track', 'PageView');
  }
  if (ADS.tiktok) {
    const q = (window.ttq = window.ttq || []);
    window.TiktokAnalyticsObject = 'ttq';
    q.methods = ['page', 'track', 'identify'];
    q.methods.forEach((m) => (q[m] = (...a) => q.push([m, ...a])));
    q._i = { [ADS.tiktok]: [] }; q._t = { [ADS.tiktok]: +new Date() }; q._o = { [ADS.tiktok]: {} };
    load('https://analytics.tiktok.com/i18n/pixel/events.js?sdkid=' + encodeURIComponent(ADS.tiktok) + '&lib=ttq');
    q.page();
  }
}

/** Report an event to whichever pixels are running (no-op before consent). */
export function track(ev, d = {}) {
  if (!live) return;
  window.gtag?.('event', ev, d);
  if (ev === 'generate_lead') {
    if (ADS.googleAds && ADS.googleAdsLabel) window.gtag?.('event', 'conversion', { send_to: ADS.googleAds + '/' + ADS.googleAdsLabel });
    window.fbq?.('track', 'Lead', d); window.ttq?.track?.('SubmitForm');
  } else if (ev === 'contact_click') { window.fbq?.('track', 'Contact'); window.ttq?.track?.('Contact'); }
  else window.fbq?.('trackCustom', ev, d);
}

/** utm / click ids from the ad that brought the visitor, kept for the session and added to enquiries. */
const AD_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'gclid', 'fbclid', 'ttclid'];
export function adSource() {
  let src = {};
  try { src = JSON.parse(sessionStorage.src || '{}'); } catch { /* storage blocked */ }
  const q = new URLSearchParams(location.search);
  AD_KEYS.forEach((k) => { if (q.get(k)) src[k] = q.get(k).slice(0, 120); });
  try { sessionStorage.src = JSON.stringify(src); } catch { /* storage blocked */ }
  return Object.entries(src).map(([k, v]) => k + '=' + v).join(', ');
}

// ---------------- lead form ----------------
const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

/** Check the fields; returns an error message or ''. */
export function validateLead(d) {
  if (!d.name) return 'Please add your name so we know who to reply to.';
  if (!d.phone && !d.email) return 'Please add a phone number or an email so we can reply.';
  if (d.email && !EMAIL.test(d.email)) return 'That email doesn’t look right. It should look like name@company.com.';
  if (d.phone && d.phone.replace(/\D/g, '').length < 7) return 'That phone number looks too short.';
  if (d.msg.length > 1500) return 'Please keep the message under 1,500 characters.';
  return '';
}

/**
 * Sends an enquiry to the Google Apps Script (SITE.leadsUrl) with the same fields the site has always used:
 * name, email, phone, msg, form, page. Spam protection: a hidden honeypot field and a minimum fill time.
 * status: idle | sending | sent | error
 */
export function useLeadForm(label, trade) {
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');
  const [wa, setWa] = useState('');
  const born = useRef(0);
  useEffect(() => { born.current = Date.now(); }, []);

  const onSubmit = async (e) => {
    e.preventDefault();
    if (status === 'sending') return;
    const f = e.currentTarget;
    const raw = Object.fromEntries(new FormData(f));
    const d = {};
    for (const k of ['name', 'email', 'phone', 'msg', 'biz', 'service', '_hp']) d[k] = String(raw[k] || '').trim();
    const err = validateLead(d);
    if (err) { setError(err); setStatus('idle'); f.querySelector('[aria-invalid=true]')?.focus(); return; }
    setError('');
    // bots fill the hidden field or submit instantly: pretend success, send nothing
    if (d._hp || Date.now() - born.current < 2500) { setStatus('sent'); return; }

    const msg = `[${d.service || 'Website'}] Business: ${d.biz || 'not given'}. Page: ${trade || 'home'}. ${d.msg}`.trim();
    const ad = adSource();
    const text = ['Hello Marcom Growth,', 'Name: ' + d.name, d.email && 'Email: ' + d.email, d.phone && 'Phone: ' + d.phone, msg.slice(0, 900)]
      .filter(Boolean).join('\n');
    setWa(waLink(text));
    setStatus('sending');
    try {
      await Promise.race([
        fetch(SITE.leadsUrl, {
          method: 'POST', mode: 'no-cors',
          body: new URLSearchParams({ name: d.name, email: d.email, phone: d.phone, msg: msg + (ad ? ` (Ad: ${ad})` : ''), form: label, page: location.href }),
        }),
        new Promise((_, x) => setTimeout(() => x(new Error('timeout')), 10000)),
      ]);
      track('generate_lead', { service: d.service || 'Website' });
      f.reset();
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  };
  return { status, error, wa, onSubmit, reset: () => setStatus('idle') };
}

// ---------------- small UI helpers ----------------
/** Adds .in to every .rv element once it scrolls into view. */
export function useReveal() {
  useEffect(() => {
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.querySelectorAll('.rv').forEach((el) => el.classList.add('in'));
      return undefined;
    }
    document.documentElement.classList.add('rv-on');
    // elements that come into view together appear one after another (--rd = stagger delay)
    const io = new IntersectionObserver((es) => es.filter((e) => e.isIntersecting).forEach((e, i) => {
      e.target.style.setProperty('--rd', Math.min(i, 6) * 90 + 'ms');
      e.target.classList.add('in'); io.unobserve(e.target);
    }), { rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('.rv').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

/** Records clicks on call and WhatsApp links. */
export function useContactClicks() {
  useEffect(() => {
    const on = (e) => {
      const a = e.target.closest?.('a[href^="tel:"],a[href*="wa.me"]');
      if (a) track('contact_click', { method: a.href.startsWith('tel') ? 'call' : 'whatsapp' });
    };
    document.addEventListener('click', on);
    return () => document.removeEventListener('click', on);
  }, []);
}

/** Lets any button pre-select a pricing tab or a form service (shared across components). */
export const bus = new EventTarget();
export const openProject = (i) => bus.dispatchEvent(new CustomEvent('project', { detail: i }));
export const pickTab = (k) => bus.dispatchEvent(new CustomEvent('tab', { detail: k }));
export const pickService = (service, msg) => bus.dispatchEvent(new CustomEvent('service', { detail: { service, msg } }));
