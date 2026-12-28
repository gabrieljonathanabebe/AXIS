import { Component } from 'react'

import Button from '@/shared/ui/primitives/Button'
import EmptyState from './EmptyState'

import type { ReactNode } from 'react'

// ===== TYPES =================================================================
type ErrorBoundaryProps = { children: ReactNode }

type ErrorBoundaryState = { hasError: boolean }

// ===== COMPONENT =============================================================
/**
 * Shows a message instead of its content when drawing it fails, so the
 * rest of the app stays usable. React offers this only to classes. State
 * inside the boundary is lost, state above it is kept.
 */
class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false }

  /** Switches to the message after an error below; React logs the error. */
  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true }
  }

  /** Draws the content once more. */
  handleRetry = (): void => {
    this.setState({ hasError: false })
  }

  /** Draws the content, or the message with a way back. */
  render(): ReactNode {
    if (!this.state.hasError) {
      return this.props.children
    }
    return (
      <EmptyState
        action={
          <Button size="sm" onClick={this.handleRetry}>
            Try again
          </Button>
        }
        description="This part could not be drawn. Your work is kept."
        title="Something went wrong"
        tone="danger"
      />
    )
  }
}

export default ErrorBoundary
