// ============================================================================
// File: src/main.jsx
// Description: Application Entry Point & Root Component Mounting
//
// Syllabus / Viva Topics (Lectures 1-72):
// - React 19 Root API (ReactDOM.createRoot)
// - React.StrictMode for highlighting potential problems in development
// - ErrorBoundary component wrapper for catching runtime rendering errors
// - Redux Toolkit Provider (`<Provider store={store}>`) for global state architecture
// - React Router 7 BrowserRouter for HTML5 history-based client-side routing
// - Context API Providers (ThemeProvider, AuthProvider, ToastProvider)
// ============================================================================

import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Provider } from "react-redux";

// Redux Toolkit Centralized Store
import store from "./redux/store";

// Root Application Component
import App from "./App";

// ErrorBoundary: Catches unhandled runtime render crashes
import ErrorBoundary from "./components/ErrorBoundary";

// Context API Providers
import { ThemeProvider } from "./context/ThemeContext.jsx";
import { AuthProvider } from "./context/AuthContext.jsx";
import { ToastProvider } from "./context/ToastContext.jsx";

// Global CSS stylesheet
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ErrorBoundary>
      {/* Redux Toolkit Provider: Centralized store for Trip Cart, Packages & Async Checkout */}
      <Provider store={store}>
        {/* BrowserRouter: Manages URL history state and enables client-side routing */}
        <BrowserRouter>
          {/* ThemeProvider: Supplies dark/light mode state and toggle functions */}
          <ThemeProvider>
            {/* AuthProvider: Manages global user session and route guard state */}
            <AuthProvider>
              {/* ToastProvider: Accessible global toast notification system */}
              <ToastProvider>
                <App />
              </ToastProvider>
            </AuthProvider>
          </ThemeProvider>
        </BrowserRouter>
      </Provider>
    </ErrorBoundary>
  </React.StrictMode>
);
