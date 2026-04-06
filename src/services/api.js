import axios from "axios";

const api = axios.create({
  baseURL: "/api",
  timeout: 15000,
});

// ── Auth ──────────────────────────────────────────────────────────────────────

export async function getGoogleAuthUrl() {
  const { data } = await api.get("/auth/google");
  return data.authUrl;
}

export async function checkAuthStatus(sessionId) {
  const { data } = await api.get("/auth/status", {
    params: { session: sessionId },
  });
  return data.isAuthenticated;
}

export async function logout(sessionId) {
  await api.post("/auth/logout", { session: sessionId });
}

// ── GMB ───────────────────────────────────────────────────────────────────────

export async function fetchBusinessDetails(sessionId) {
  const { data } = await api.get("/gmb/details", {
    params: { session: sessionId },
  });
  return data;
}
