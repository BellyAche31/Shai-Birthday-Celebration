import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { normalizeHashPath } from './routes';
import './index.css';

// Rewrite a raw `#/shais-###` URL to its encoded form before the router reads
// it — see routes.ts.
normalizeHashPath();

const container = document.getElementById('root');
if (!container) throw new Error('Root element not found');

createRoot(container).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
