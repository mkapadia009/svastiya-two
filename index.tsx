import React from 'react';
import ReactDOM from 'react-dom/client';
import { HashRouter, MemoryRouter } from 'react-router-dom';
import App from './App';
import './index.css';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

// Helper to select the appropriate router
// In some sandboxed environments (like iframes with strict security), accessing
// window.history.state throws a SecurityError. In these cases, we fallback to MemoryRouter.
const getSafeRouter = () => {
  try {
    // Check if running in a blob URL (often used in sandboxed previews)
    // Accessing location or history in blob: context can be restricted causing TypeError: Location.assign
    if (window.location.protocol === 'blob:') {
      return MemoryRouter;
    }

    // Try to access history.state to verify permissions
    const _ = window.history.state;
    return HashRouter;
  } catch (error) {
    console.warn("History API restricted, falling back to MemoryRouter");
    return MemoryRouter;
  }
};

const Router = getSafeRouter();

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <Router>
      <App />
    </Router>
  </React.StrictMode>
);