import { Component, type ReactNode } from 'react';

interface MotionSafeBoundaryProps {
  children: ReactNode;
  fallback: ReactNode;
}

interface MotionSafeBoundaryState {
  hasError: boolean;
}

export class MotionSafeBoundary extends Component<
  MotionSafeBoundaryProps,
  MotionSafeBoundaryState
> {
  state: MotionSafeBoundaryState = { hasError: false };

  static getDerivedStateFromError(): MotionSafeBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(): void {
    // Gracefully fall back to the static final state without crashing the page.
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}
