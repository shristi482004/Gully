// hooks/useAsk.js
import { useState } from "react";

export function useAsk() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState(null);
  const [asking, setAsking] = useState(false);

  async function ask() {
    if (!question.trim() || asking) return;
    setAsking(true);
    setAnswer(null);
    try {
      const res = await fetch("https://gully-backend-415569814474.asia-south1.run.app/api/insights/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question }),
      });
      const json = await res.json();
      setAnswer(json.success ? json.data.answer : "Gully couldn't answer that right now. Try again!");
    } catch {
      setAnswer("Couldn't reach Gully server.");
    } finally {
      setAsking(false);
    }
  }

  return { question, setQuestion, answer, asking, ask };
}
