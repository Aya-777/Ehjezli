import { StrictMode, Suspense } from 'react';
import { createRoot } from 'react-dom/client';
import { RouterProvider } from 'react-router-dom';
import '@/shared/i18n'; // Initialize i18n before rendering
import { AppProviders } from '@/app/providers/AppProviders';
import { router } from '@/app/router';
import './app/styles/index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AppProviders>
      <Suspense fallback={<div className="min-h-screen bg-bg" />}>
        <RouterProvider router={router} />
      </Suspense>
    </AppProviders>
  </StrictMode>
);