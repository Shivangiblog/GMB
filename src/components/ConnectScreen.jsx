import React, { useState } from "react";
import { getGoogleAuthUrl } from "../services/api";

export default function ConnectScreen() {
  const [loading, setLoading] = useState(false);

  async function handleConnect() {
    setLoading(true);
    try {
      const url = await getGoogleAuthUrl();
      window.location.href = url;
    } catch (err) {
      alert("Could not reach backend. Is the server running on port 5000?");
      setLoading(false);
    }
  }

  return (
    <div className="connect-screen">
      <div className="connect-card">
        <div className="connect-logo">
          <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
            <rect width="48" height="48" rx="12" fill="#1a73e8" />
            <path
              d="M24 10C16.268 10 10 16.268 10 24s6.268 14 14 14 14-6.268 14-14S31.732 10 24 10zm0 4a10 10 0 110 20 10 10 0 010-20z"
              fill="white"
              fillOpacity="0.3"
            />
            <path
              d="M24 16c-4.418 0-8 3.582-8 8s3.582 8 8 8 8-3.582 8-8-3.582-8-8-8zm0 3a5 5 0 110 10A5 5 0 0124 19z"
              fill="white"
            />
          </svg>
        </div>

        <h1 className="connect-title">GMB Dashboard</h1>
        <p className="connect-subtitle">
          Connect your Google Business Profile to view your business analytics
          and details in one place.
        </p>

        <ul className="connect-permissions">
          <li>✓ Business name, address &amp; contact info</li>
          <li>✓ Categories &amp; website</li>
          <li>✓ Ratings &amp; review count</li>
        </ul>

        <button
          className="btn-connect"
          onClick={handleConnect}
          disabled={loading}
        >
          {loading ? (
            <span className="spinner" />
          ) : (
            <>
              <GoogleIcon />
              Connect with Google
            </>
          )}
        </button>

        <p className="connect-note">
          You will be redirected to Google's secure sign-in page.
        </p>
      </div>
    </div>
  );
}

function GoogleIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" className="google-icon">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  );
}
