import { createElement } from 'react';
import { createBrowserRouter } from 'react-router-dom';
import { SmokeTestPage } from '@/pages/SmokeTestPage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: createElement(SmokeTestPage),
  },
]);