import { lazy, Suspense } from 'react'
import { createBrowserRouter } from 'react-router-dom'
import { AppShell } from '../components/AppShell'
import { RouteErrorBoundary } from '../components/RouteErrorBoundary'

const HomePage = lazy(() => import('../pages/HomePage'))

function LoadingRoute() {
  return <p className="loading" role="status">Loading…</p>
}

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppShell />,
    errorElement: <RouteErrorBoundary />,
    children: [
      {
        index: true,
        element: (
          <Suspense fallback={<LoadingRoute />}>
            <HomePage />
          </Suspense>
        ),
      },
    ],
  },
])
