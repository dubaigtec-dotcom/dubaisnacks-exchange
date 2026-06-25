import { Outlet, RouterProvider, createBrowserRouter, type RouteObject } from 'react-router-dom';
import RootLayout from './layouts/RootLayout';
import { routes } from './routes';

const rootElement = (
  <RootLayout>
    <Outlet />
  </RootLayout>
);

const routeTree: RouteObject[] = [
  {
    element: rootElement,
    children: routes,
  },
];

const router = createBrowserRouter(routeTree);

export default function App() {
  return <RouterProvider router={router} />;
}
