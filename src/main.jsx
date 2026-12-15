import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles.css';

const root = document.getElementById('root');
const tradeKey = document.body.dataset.trade || new URLSearchParams(location.search).get('trade') || '';
const app = <StrictMode><App tradeKey={tradeKey} /></StrictMode>;
// production pages are prerendered, so hydrate them; the dev server starts empty
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
