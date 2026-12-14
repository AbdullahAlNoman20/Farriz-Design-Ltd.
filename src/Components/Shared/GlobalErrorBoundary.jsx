import { Component } from 'react';
export default class GlobalErrorBoundary extends Component {
  state = { error: null };
  static getDerivedStateFromError(error) { return { error }; }
  componentDidCatch(error, info) { console.error('[ErrorBoundary]', error, info); }
  render() {
    if (!this.state.error) return this.props.children;
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-3 p-8 text-center">
        <h2 className="font-display text-xl font-extrabold text-rose-700">Something went wrong on this page</h2>
        <p className="max-w-lg text-sm text-ink-500">{String(this.state.error?.message || this.state.error)}</p>
        <button className="btn btn-primary" onClick={() => { this.setState({ error: null }); window.location.reload(); }}>Reload</button>
      </div>);
  }
}
