import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

const rootEl = document.getElementById('root')!;

if (rootEl.hasChildNodes()) {
  // Prerendered production HTML: hydrate for interactivity.
  hydrateRoot(rootEl, <App />);
} else {
  // Dev server / non-prerendered fallback.
  createRoot(rootEl).render(<App />);
}
