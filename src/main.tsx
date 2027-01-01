import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { inject } from '@vercel/analytics';
import { createBrowserRouter, RouterProvider } from 'react-router';

import '@fontsource/ibm-plex-sans-arabic/400.css';
import '@fontsource/ibm-plex-sans-arabic/500.css';
import '@fontsource/ibm-plex-sans-arabic/600.css';
import '@fontsource/ibm-plex-sans-arabic/700.css';
import '@/styles/globals.css';

import { routes } from '@/app/routes';

const root = document.getElementById('root')!;
const app = (
  <StrictMode>
    <RouterProvider router={createBrowserRouter(routes)} />
  </StrictMode>
);

// The dev server, `/`, and 404.html have no markup for the current URL to hydrate.
if (root.dataset.path === window.location.pathname.replace(/\/$/, '')) hydrateRoot(root, app);
else createRoot(root).render(app);

inject();
