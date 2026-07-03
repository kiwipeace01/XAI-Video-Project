import {
  Outlet,
  createRootRoute,
  createRoute,
  createRouter,
} from '@tanstack/react-router'
import { StudyLayout } from '../features/study/components/StudyLayout'
import { CompleteRoute } from '../routes/complete'
import { ConsentRoute } from '../routes/consent'
import { InstructionsRoute } from '../routes/instructions'
import { QuestionnaireRoute } from '../routes/questionnaire'
import { VideoTaskRoute } from '../routes/video-task'

function RootRouteComponent() {
  return (
    <StudyLayout>
      <Outlet />
    </StudyLayout>
  )
}

const rootRoute = createRootRoute({
  component: RootRouteComponent,
})

const consentRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: ConsentRoute,
})

const instructionsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/instructions',
  component: InstructionsRoute,
})

const videoTaskRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/videos/$videoId/tasks/$taskId',
  component: VideoTaskRoute,
})

const questionnaireRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/questionnaires/$questionnaireId',
  component: QuestionnaireRoute,
})

const completeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/complete',
  component: CompleteRoute,
})

const routeTree = rootRoute.addChildren([
  consentRoute,
  instructionsRoute,
  videoTaskRoute,
  questionnaireRoute,
  completeRoute,
])

export const router = createRouter({
  routeTree,
})

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}
