import { Component } from 'react';
import { Link } from 'react-router-dom';

/**
 * Catches errors thrown while rendering, so one broken component shows a message instead of a blank page.
 * Layout gives it key={pathname}, so moving to another page resets it.
 */
export default class ErrorBoundary extends Component {
  state = { error: null };

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    console.error('UI error', error, info.componentStack);
  }

  render() {
    if (!this.state.error) return this.props.children;
    return (
      <div className="crash">
        <h2>Something went wrong on this page</h2>
        <p className="muted">The rest of LapX still works. You can try again or go back to the home page.</p>
        <div className="actions">
          <button type="button" onClick={() => this.setState({ error: null })}>Try again</button>
          <Link to="/" className="button secondary">Go home</Link>
        </div>
      </div>
    );
  }
}
