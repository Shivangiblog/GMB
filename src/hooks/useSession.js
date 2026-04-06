import { useState, useEffect, useCallback } from "react";
import { checkAuthStatus, logout as apiLogout } from "../services/api";

const SESSION_KEY = "gmb_session_id";

export function useSession() {
  const [sessionId, setSessionId] = useState(
    () => localStorage.getItem(SESSION_KEY) || null
  );
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [checking, setChecking] = useState(true);

  // On mount: check if a new session came back from OAuth callback
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const newSession = params.get("session");

    if (newSession) {
      localStorage.setItem(SESSION_KEY, newSession);
      setSessionId(newSession);
      // Clean the URL
      window.history.replaceState({}, document.title, "/");
    }
  }, []);

  // Whenever sessionId changes, verify it with the backend
  useEffect(() => {
    if (!sessionId) {
      setIsAuthenticated(false);
      setChecking(false);
      return;
    }

    setChecking(true);
    checkAuthStatus(sessionId)
      .then((ok) => setIsAuthenticated(ok))
      .catch(() => setIsAuthenticated(false))
      .finally(() => setChecking(false));
  }, [sessionId]);

  const logout = useCallback(async () => {
    if (sessionId) await apiLogout(sessionId);
    localStorage.removeItem(SESSION_KEY);
    setSessionId(null);
    setIsAuthenticated(false);
  }, [sessionId]);

  return { sessionId, isAuthenticated, checking, logout };
}
