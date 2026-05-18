// utils/logger.js
// Lightweight structured logger. Replace with winston/pino for production.

const timestamp = () => new Date().toISOString();

export const logger = {
  info: (msg, data = "") =>
    console.log(`[${timestamp()}] ℹ️  ${msg}`, data || ""),

  success: (msg, data = "") =>
    console.log(`[${timestamp()}] ✅ ${msg}`, data || ""),

  warn: (msg, data = "") =>
    console.warn(`[${timestamp()}] ⚠️  ${msg}`, data || ""),

  error: (msg, err = "") => {
    console.error(`[${timestamp()}] ❌ ${msg}`);
    if (err?.response?.data) console.error("   API response:", JSON.stringify(err.response.data));
    else if (err?.message) console.error("   Error:", err.message);
  },

  ai: (msg) =>
    console.log(`[${timestamp()}] 🤖 ${msg}`),
};
