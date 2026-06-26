import { Component, ErrorInfo, ReactNode } from 'react'

type ErrorBoundaryProps = {
  children: ReactNode
}

type ErrorBoundaryState = {
  hasError: boolean
}

export default class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('ErrorBoundary caught an error:', error, info)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="rounded-[2rem] border border-rose-200/75 bg-[var(--card-soft)] p-8 text-[var(--text)] shadow-neu">
          <p className="text-sm uppercase tracking-[0.28em] text-rose-600">Something went wrong</p>
          <h1 className="mt-3 text-3xl font-semibold">We hit a snag.</h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-[var(--text-muted)]">
            Refresh the app or reopen it to continue browsing recipes. If the issue persists, clear your browser storage and try again.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-6 inline-flex items-center justify-center rounded-full bg-rose-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-rose-700"
          >
            Reload app
          </button>
        </div>
      )
    }

    return this.props.children
  }
}
