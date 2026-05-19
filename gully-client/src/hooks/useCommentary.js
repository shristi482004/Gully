// hooks/useCommentary.js
import { useState, useCallback } from "react";

export function useCommentary() {
  const [commentary, setCommentary] = useState(null);
  const [language, setLanguage] = useState("english");
  const [loading, setLoading] = useState(false);

  const fetchCommentary = useCallback(async (lang = language) => {
    setLoading(true);
    try {
      const res = await fetch(`https://gully-backend-415569814474.asia-south1.run.app/api/insights/ask/commentary?language=${lang}`);
      const json = await res.json();
      if (json.success) {
        setCommentary(json.data.commentary);
        setLanguage(lang);
      }
    } catch {
      setCommentary("Commentary unavailable right now.");
    } finally {
      setLoading(false);
    }
  }, [language]);

  return { commentary, language, loading, fetchCommentary, setLanguage };
}
