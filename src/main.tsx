import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { loadMessages } from './locales';
import { languages, preferredLanguage, splitLocalePath } from './lib/routes';
import { App } from './App';
import './styles/globals.css';

async function start() {
  const container = document.getElementById('root')!;
  const language = splitLocalePath(window.location.pathname).language ?? preferredLanguage();
  // Load the page language before the first render so hydration matches the prerendered HTML.
  await loadMessages(language);

  const app = (
    <StrictMode>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </StrictMode>
  );

  // Prerendered pages are hydrated; the plain shell (root redirect, 404) renders on the client.
  if (container.firstElementChild) hydrateRoot(container, app);
  else createRoot(container).render(app);

  // Fetch the other languages when the browser is idle, so switching is instant.
  const preload = () => languages.filter((other) => other !== language).forEach((other) => void loadMessages(other));
  if ('requestIdleCallback' in window) window.requestIdleCallback(preload, { timeout: 4000 });
  else setTimeout(preload, 2000);
}

void start();
