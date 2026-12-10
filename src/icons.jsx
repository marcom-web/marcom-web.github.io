// Small inline SVG icons shared across sections (inline = no extra requests).
const line = { fill: 'none', stroke: 'currentColor', strokeLinecap: 'round' };

export const ArrowUpRight = () => (
  <svg viewBox="0 0 24 24" {...line} strokeWidth="2.2"><path d="M7 17 17 7M8 7h9v9" /></svg>
);
export const ChatIcon = () => (
  <svg viewBox="0 0 24 24" {...line} strokeWidth="2" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>
);
export const Sparkle = () => (
  <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8zM19 15l.9 2.6 2.6.9-2.6.9L19 22l-.9-2.6-2.6-.9 2.6-.9z" /></svg>
);
export const PhonePath = () => (
  <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />
);
export const Phone = () => <svg viewBox="0 0 24 24"><PhonePath /></svg>;
export const WhatsApp = ({ full = true }) => (
  <svg viewBox="0 0 24 24">
    <path d="M3 21l1.6-4.7A8.5 8.5 0 1 1 8 19.6z" />
    {full && <path d="M9 8.6c0 3.3 3 6.4 6.4 6.4l1.2-1.4-2-1-1 .8a5 5 0 0 1-2.9-2.9l.8-1-1-2z" />}
  </svg>
);
export const Mail = () => (
  <svg viewBox="0 0 24 24"><rect x="2" y="4" width="20" height="16" rx="3" /><path d="m22 7-10 6L2 7" /></svg>
);
export const Instagram = ({ dot = true }) => (
  <svg viewBox="0 0 24 24">
    <rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" />
    {dot ? <circle cx="17.5" cy="6.5" r=".8" fill="#fff" stroke="none" /> : <circle cx="17.5" cy="6.5" r=".8" />}
  </svg>
);
export const Facebook = () => (
  <svg viewBox="0 0 24 24"><path d="M14 8h3V4h-3a4 4 0 0 0-4 4v2H8v4h2v7h4v-7h3l1-4h-4V8.5c0-.3.2-.5.5-.5z" /></svg>
);
export const Globe = () => (
  <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" /><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20" /></svg>
);
export const Pin = () => (
  <svg viewBox="0 0 24 24"><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z" /><circle cx="12" cy="10" r="2.6" /></svg>
);
export const RocketPaths = () => (
  <>
    <path d="M4.5 16.5c-1.5 1.3-2 5-2 5s3.7-.5 5-2c.7-.8.7-2.1-.1-2.9a2.2 2.2 0 0 0-2.9-.1z" />
    <path d="m12 15-3-3a22 22 0 0 1 2-3.9A12.9 12.9 0 0 1 22 2c0 2.7-.8 7.5-6 11a22.4 22.4 0 0 1-4 2z" />
    <path d="M9 12H4s.6-3 2-4c1.6-1.1 5 0 5 0M12 15v5s3-.6 4-2c1.1-1.6 0-5 0-5" />
  </>
);
