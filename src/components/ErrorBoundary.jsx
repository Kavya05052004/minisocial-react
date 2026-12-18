/*
 * Class-based Error Boundary that catches unexpected runtime errors in child
 * components and shows a friendly fallback UI instead of a blank screen.
 */
import { Component } from "react";
import "../styles/ErrorBoundary.css";

// CONCEPT: Class Component Error Boundary - uses getDerivedStateFromError to catch crashes
class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, errorMessage: "" };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      errorMessage: error?.message || "An unexpected error occurred.",
    };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="card error-boundary">
          <h2>Something went wrong</h2>
          <p>{this.state.errorMessage}</p>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => this.setState({ hasError: false, errorMessage: "" })}
          >
            Try Again
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
