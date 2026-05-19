// hooks/useShareable.js
import { useState } from "react";

export function useShareable() {
  const [shareable, setShareable] = useState(null);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(null);

  async function fetchShareable() {
    setLoading(true);
    try {
      const res = await fetch("https://gully-backend-415569814474.asia-south1.run.app/api/insights/shareable");
      const json = await res.json();
      if (json.success) setShareable(json.data.shareable);
    } catch {
      // silently fail
    } finally {
      setLoading(false);
    }
  }

  async function copyToClipboard(text, key) {
    await navigator.clipboard.writeText(text);
    setCopied(key);
    setTimeout(() => setCopied(null), 2000);
  }

  return { shareable, loading, fetchShareable, copied, copyToClipboard };
}
