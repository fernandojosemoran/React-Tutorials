import { createBrowserRouter, type RouteObject } from 'react-router';

import App from './App';
import Error404 from './apps/shared/components/errors/Error404/Error404';
import characterRoutes from './apps/home/pages/character.routes';
import authRoutes from './apps/auth/pages/auth.routes';
import AuthGuard from './apps/auth/guards/AuthGuard';
import HiddenAuthFormsGuard from './apps/auth/guards/HiddenAuthFormsGuard';
import cacheLastPageViewedMiddleware from './apps/shared/middlewares/cacheLastPageViewedMiddleware';

export const rootRoute: RouteObject = {
  path: '/',
  Component: App,
};

export const error404Route: RouteObject = {
  path: '*',
  Component: Error404,
};

const routes: RouteObject[] = [
  error404Route,
  {
    element: <HiddenAuthFormsGuard />,
    children: [...authRoutes],
  },
  {
    element: <AuthGuard />,
    children: [...characterRoutes, rootRoute],
    middleware: [cacheLastPageViewedMiddleware()],
  },
];

const router = createBrowserRouter(routes);

export default router;
