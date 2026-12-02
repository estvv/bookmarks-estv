import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { loadSession } from './utils/auth';
import './index.css';

// Public app: everyone reads; signing in (auth-estv) unlocks editing.
function render() {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}

void loadSession().finally(render);
