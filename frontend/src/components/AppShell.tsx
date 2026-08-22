import { Outlet } from 'react-router-dom'

export function AppShell() {
  return (
    <div className="app-shell">
      <header className="site-header">
        <a className="brand" href="/" aria-label="MCQ Platform home">MCQ Platform</a>
        <span className="foundation-label">Foundation</span>
      </header>
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  )
}
