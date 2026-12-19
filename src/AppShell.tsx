import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import { Navbar } from './components/layout/Navbar'
import { Footer } from './components/layout/Footer'
import { ScrollManager } from './components/layout/ScrollManager'
import { ErrorBoundary } from './components/layout/ErrorBoundary'
import Home from './pages/Home'
import NotFound from './pages/NotFound'

// Detail pages load on demand to keep the first paint small.
const ProjectDetail = lazy(() => import('./pages/ProjectDetail'))

function PageFallback() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center pt-16" role="status">
      <span className="font-mono text-sm text-faint">Loading…</span>
    </div>
  )
}

/** Everything inside the router. Shared by the browser app (App.tsx) and the build-time prerender. */
export function AppShell() {
  return (
    <>
      <a
        href="#main"
        onClick={(e) => {
          e.preventDefault()
          document.getElementById('main')?.focus()
        }}
        className="sr-only z-[60] bg-trace px-4 py-2 font-label font-semibold text-trace-ink focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <ScrollManager />
      <Navbar />
      <main id="main" tabIndex={-1} className="outline-none">
        <ErrorBoundary label="this page">
          <Suspense fallback={<PageFallback />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/projects/:id" element={<ProjectDetail />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </ErrorBoundary>
      </main>
      <Footer />
    </>
  )
}
