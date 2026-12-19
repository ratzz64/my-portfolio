import { Component, type ErrorInfo, type ReactNode } from 'react'

interface State {
  error: Error | null
}

/** Keeps one broken section (e.g. a typo in a content file) from blanking the whole site. */
export class ErrorBoundary extends Component<{ children: ReactNode; label?: string }, State> {
  state: State = { error: null }

  static getDerivedStateFromError(error: Error): State {
    return { error }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error(`[${this.props.label ?? 'app'}]`, error, info.componentStack)
  }

  render() {
    if (!this.state.error) return this.props.children
    return (
      <div role="alert" className="container-page py-16">
        <div className="border border-dashed border-datum/60 bg-surface p-6">
          <p className="label uppercase tracking-[0.12em] text-datum">Something went wrong{this.props.label ? ` in ${this.props.label}` : ''}</p>
          <p className="mt-2 text-muted">
            This part of the page failed to render. If you just edited a content file, check it for a missing comma or quote.
          </p>
          {import.meta.env.DEV && <pre className="mt-4 overflow-x-auto font-mono text-xs text-faint">{this.state.error.message}</pre>}
          <button type="button" onClick={() => this.setState({ error: null })} className="mt-4 font-label text-sm font-semibold text-trace hover:underline">
            Try again
          </button>
        </div>
      </div>
    )
  }
}
