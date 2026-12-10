import { useEffect, useRef, useState } from 'react';
import { SITE } from './data.jsx';

/** True while the splash intro (plain HTML in index.html) is still playing. */
export const introOn = () =>
  typeof document !== 'undefined' && document.documentElement.classList.contains('intro-on');

/** Run cb once the intro has finished (or right away if there is none). */
export function afterIntro(cb, fallbackMs) {
  if (!introOn()) return cb(), () => {};
  addEventListener('intro:done', cb, { once: true });
  const t = setTimeout(cb, fallbackMs);
  return () => { removeEventListener('intro:done', cb); clearTimeout(t); };
}

/** Moves the gradient pill under the active tab, like the original site. */
export function useTabIndicator(active) {
  const listRef = useRef(null);
  useEffect(() => {
    const list = listRef.current;
    const place = () => {
      const b = list.querySelector('[role=tab][aria-selected=true]');
      const ind = list.querySelector(':scope > i');
      if (b && ind) { ind.style.left = b.offsetLeft + 'px'; ind.style.width = b.offsetWidth + 'px'; }
    };
    place();
    addEventListener('resize', place);
    document.fonts?.ready.then(place);
    return () => removeEventListener('resize', place);
  }, [active]);
  return listRef;
}

/** Left/right arrow keys move between tabs (WAI-ARIA tabs pattern). */
export function onTabKeys(e) {
  const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
  if (!d) return;
  e.preventDefault();
  const tabs = [...e.currentTarget.parentElement.querySelectorAll('[role=tab]')];
  const n = tabs[(tabs.indexOf(e.currentTarget) + d + tabs.length) % tabs.length];
  n.focus();
  n.click();
}

function waLink(d) {
  const L = ['Hello Marcom Growth Team,', '', 'New website project inquiry:', '', 'Name: ' + d.name, 'Email: ' + d.email];
  if (d.phone) L.push('Phone: ' + d.phone);
  if (d.msg) L.push('', 'Message:', d.msg.slice(0, 1200));
  return 'https://wa.me/' + SITE.whatsapp + '?text=' + encodeURIComponent(L.join('\n'));
}

/** Lead form: save to the Google Sheet, then hand off to WhatsApp (max 8s wait). */
export function useLeadForm(label) {
  const [status, setStatus] = useState('idle'); // idle | sending | sent
  const [note, setNote] = useState(null); // { text, ok }
  const onSubmit = async (e) => {
    e.preventDefault();
    const f = e.currentTarget;
    const d = Object.fromEntries(new FormData(f));
    for (const k of ['name', 'email', 'phone', 'msg']) d[k] = (d[k] || '').trim();
    if (!d.name || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(d.email)) {
      setNote({ text: 'Please add your name and a valid email.', ok: false });
      return;
    }
    setStatus('sending');
    const wa = waLink(d);
    await Promise.race([
      fetch(SITE.leadsUrl, {
        method: 'POST', mode: 'no-cors',
        body: new URLSearchParams({ ...d, form: label, page: location.href }),
      }).catch(() => {}),
      new Promise((r) => setTimeout(r, 8000)),
    ]);
    f.reset();
    setStatus('sent');
    setNote({ text: 'Thanks! Opening WhatsApp so you can send us your details...', ok: true });
    setTimeout(() => { location.href = wa; }, 700);
    setTimeout(() => setStatus('idle'), 4000);
  };
  return { status, note, onSubmit };
}
