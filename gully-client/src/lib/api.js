// lib/api.js — centralized API helpers

const BASE = "https://gully-backend-415569814474.asia-south1.run.app/api";

export async function get(path) {
  const res = await fetch(`${BASE}${path}`);
  return res.json();
}

export async function post(path, body) {
  const res = await fetch(`${BASE}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  return res.json();
}

// Commentary language options
export const LANGUAGES = ["english", "hindi", "hinglish", "genz"];
export const LANGUAGE_LABELS = {
  english: "English",
  hindi: "हिंदी",
  hinglish: "Hinglish",
  genz: "Gen-Z",
};
