import {
  createHashHistory,
  createRootRoute,
  createRoute,
  createRouter,
  Navigate,
  Outlet,
} from '@tanstack/react-router';
import { App, routeToPath } from './App';
import { StudyRoute } from './types/study';

const rootRoute = createRootRoute({
  component: () => <Outlet />,
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: () => <Navigate to="/consent" />,
});

const consentRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/consent',
  component: () => <RoutedApp route={{ stage: 'consent', videoIndex: 0, taskIndex: 0 }} />,
});

const instructionsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/instructions',
  component: () => <RoutedApp route={{ stage: 'instructions', videoIndex: 0, taskIndex: 0 }} />,
});

const experimentRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/experiment/$videoIndex/$taskIndex',
  component: ExperimentRouteComponent,
});

const postVideoRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/post-video/$videoIndex',
  component: PostVideoRouteComponent,
});

const reviewRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/review',
  component: () => <RoutedApp route={{ stage: 'review', videoIndex: 0, taskIndex: 0 }} />,
});

const completeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/complete',
  component: () => <RoutedApp route={{ stage: 'complete', videoIndex: 0, taskIndex: 0 }} />,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  consentRoute,
  instructionsRoute,
  experimentRoute,
  postVideoRoute,
  reviewRoute,
  completeRoute,
]);

export const router = createRouter({ routeTree, history: createHashHistory() });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

function ExperimentRouteComponent() {
  const params = experimentRoute.useParams();
  const videoIndex = Number.isFinite(Number(params.videoIndex)) ? Number(params.videoIndex) : 0;
  const taskIndex = Number.isFinite(Number(params.taskIndex)) ? Number(params.taskIndex) : 0;

  return <RoutedApp route={{ stage: 'experiment', videoIndex, taskIndex }} />;
}

function PostVideoRouteComponent() {
  const params = postVideoRoute.useParams();
  const videoIndex = Number.isFinite(Number(params.videoIndex)) ? Number(params.videoIndex) : 0;

  return <RoutedApp route={{ stage: 'postVideo', videoIndex, taskIndex: 0 }} />;
}

function RoutedApp({ route }: { route: StudyRoute }) {
  return <App navigateTo={(nextRoute) => router.navigate({ to: routeToPath(nextRoute) })} route={route} />;
}
