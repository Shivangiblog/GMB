import React from "react";
import { useSession } from "./hooks/useSession";
import { useBusinessData } from "./hooks/useBusinessData";
import ConnectScreen from "./components/ConnectScreen";
import Dashboard from "./components/Dashboard";
import "./App.css";

export default function App() {
  const { sessionId, isAuthenticated, checking, logout } = useSession();
  const { data, loading, error } = useBusinessData(sessionId, isAuthenticated);

  // ── Auth checking ──────────────────────────────────────────────────────────
  if (checking) {
    return <FullPageSpinner message="Checking session…" />;
  }

  // ── Not authenticated ──────────────────────────────────────────────────────
  if (!isAuthenticated) {
    return <ConnectScreen />;
  }

  // ── Loading business data ──────────────────────────────────────────────────
  if (loading) {
    return <FullPageSpinner message="Fetching business data…" />;
  }

  // ── Error ──────────────────────────────────────────────────────────────────
  if (error) {
    return (
      <div className="fullpage-center">
        <div className="error-card">
          <span className="error-icon">⚠️</span>
          <h2>Something went wrong</h2>
          <p>{error}</p>
          <button className="btn-retry" onClick={logout}>
            Disconnect &amp; retry
          </button>
        </div>
      </div>
    );
  }

  // ── Dashboard ──────────────────────────────────────────────────────────────
  if (data) {
    return <Dashboard data={data} onLogout={logout} />;
  }

  return null;
}

function FullPageSpinner({ message }) {
  return (
    <div className="fullpage-center">
      <div className="loader-wrap">
        <div className="loader" />
        <p className="loader-text">{message}</p>
      </div>
    </div>
  );
}
