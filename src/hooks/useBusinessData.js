import { useState, useEffect } from "react";
import { fetchBusinessDetails } from "../services/api";

export function useBusinessData(sessionId, isAuthenticated) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!isAuthenticated || !sessionId) return;

    setLoading(true);
    setError(null);

    fetchBusinessDetails(sessionId)
      .then((res) => setData(res))
      .catch((err) => {
        const msg =
          err.response?.data?.error || err.message || "Failed to load data";
        setError(msg);
      })
      .finally(() => setLoading(false));
  }, [sessionId, isAuthenticated]);

  return { data, loading, error };
}
