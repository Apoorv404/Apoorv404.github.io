import { Component } from "react";

export default class PageErrorBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (!this.state.failed) return this.props.children;

    return (
      <section className="text-center px-3 py-5" role="alert">
        <h2 className="section-title">This page couldn’t load</h2>
        <p>Try reloading the page or choose another page from the menu.</p>
        <button type="button" className="btn btn-accent" onClick={() => window.location.reload()}>
          Reload page
        </button>
      </section>
    );
  }
}
