// hooks/useMatch.js
// Fetches live match data from the Gully backend and auto-refreshes every 30s.

import { useState, useEffect, useCallback } from "react";

const POLL_INTERVAL = 30000;

export function useMatch() {
  const [match, setMatch] = useState(null);
  const [insights, setInsights] = useState(null);
  const [momentum, setMomentum] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [usingMockData, setUsingMockData] = useState(false);

  const fetchMatch = useCallback(async () => {
    try {
      const res = await fetch("https://gully-backend-415569814474.asia-south1.run.app/api/match/live");
      const json = await res.json();
      if (json.success) {
        setMatch(json.data.match);
        setInsights(json.data.insights);
        setMomentum(json.data.momentum);
        setUsingMockData(json.meta?.usingMockData || false);
        setError(null);
      } else {
        setError(json.error);
      }
    } catch {
      setError("Could not reach Gully server. Is it running on port 8000?");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchMatch();
    const timer = setInterval(fetchMatch, POLL_INTERVAL);
    return () => clearInterval(timer);
  }, [fetchMatch]);

  return { match, insights, momentum, loading, error, usingMockData, refetch: fetchMatch };
}
