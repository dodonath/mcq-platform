import { isRouteErrorResponse, useRouteError } from 'react-router-dom'

export function RouteErrorBoundary() {
  const error = useRouteError()
  const message = isRouteErrorResponse(error)
    ? `${error.status} ${error.statusText}`
    : 'An unexpected error occurred while loading this page.'

  return (
    <main className="error-state" role="alert">
      <h1>Unable to load MCQ Platform</h1>
      <p>{message}</p>
      <a href="/">Return to the start</a>
    </main>
  )
}
