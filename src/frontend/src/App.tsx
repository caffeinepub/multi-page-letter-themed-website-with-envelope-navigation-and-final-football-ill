import { createRouter, RouterProvider, createRoute, createRootRoute } from '@tanstack/react-router';
import HomePage from './pages/HomePage';
import Letter1Page from './pages/Letter1Page';
import Letter2Page from './pages/Letter2Page';
import FinalIllustrationPage from './pages/FinalIllustrationPage';

const rootRoute = createRootRoute({
  component: () => <RouterProvider router={router} />
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: HomePage
});

const letter1Route = createRoute({
  getParentRoute: () => rootRoute,
  path: '/letter1',
  component: Letter1Page
});

const letter2Route = createRoute({
  getParentRoute: () => rootRoute,
  path: '/letter2',
  component: Letter2Page
});

const finalRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/forever',
  component: FinalIllustrationPage
});

const routeTree = rootRoute.addChildren([indexRoute, letter1Route, letter2Route, finalRoute]);

const router = createRouter({ routeTree });

export default function App() {
  return <RouterProvider router={router} />;
}
