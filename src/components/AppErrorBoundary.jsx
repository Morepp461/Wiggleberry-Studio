import React from 'react';

export default class AppErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error, info) {
    console.error('Wiggleberry application render failed:', error, info);
  }

  render() {
    if (this.state.failed) {
      return (
        <main className="wb-fatal-screen" role="alert">
          <div className="wb-fatal-card">
            <span aria-hidden="true">🌱</span>
            <h1>Something went a little wonky.</h1>
            <p>Wiggleberry Studio could not finish loading this page. Refresh to try again.</p>
            <button type="button" onClick={() => window.location.reload()}>Refresh page</button>
          </div>
        </main>
      );
    }
    return this.props.children;
  }
}
