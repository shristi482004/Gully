// config/env.js
// Validates required environment variables on startup.
// Throws a clear error early rather than cryptic failures later.

import dotenv from "dotenv";
dotenv.config();

const REQUIRED = ["GEMINI_API_KEY"];

const MISSING = REQUIRED.filter((key) => !process.env[key]);

if (MISSING.length > 0) {
  console.error(`\n❌  Missing required environment variables: ${MISSING.join(", ")}`);
  console.error(`    Copy .env.example → .env and fill in your keys.\n`);
  process.exit(1);
}

// Warn (not crash) if cricket API key is missing — we'll use mock data
if (!process.env.RAPID_API_KEY) {
  console.warn("⚠️   RAPID_API_KEY not set — using mock cricket data.");
}

export const config = {
  port: parseInt(process.env.PORT || "8080"),
  geminiApiKey: process.env.GEMINI_API_KEY,
  rapidApiKey: process.env.RAPID_API_KEY || null,
  pollIntervalMs: parseInt(process.env.POLL_INTERVAL_MS || "30000"),
  useMockData: process.env.USE_MOCK_DATA === "true" || !process.env.RAPID_API_KEY,
};
