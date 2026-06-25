import { type RouteObject } from 'react-router-dom';
import HomePage from './pages/index';
import NotFoundPage from './pages/_404';

export const routes: RouteObject[] = [
  {
    path: '/',
    element: <HomePage />,
  },
  {
    path: '*',
    element: <NotFoundPage />,
  },
];

// Type-safe navigation helpers (kept for compatibility)
export type Path = '/';
export type Params = Record<string, string | undefined>;
