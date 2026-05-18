// services/pollingService.js
// Orchestrates the polling loop:
//   1. Fetch live match data from Cricbuzz
//   2. Recalculate momentum scores
//   3. Generate fresh AI insights
// Runs on a configurable interval (default 30s).

import { fetchLiveMatch } from "./cricketService.js";
import { refreshInsights } from "./geminiService.js";
import { calculateMomentum } from "./momentumService.js";
import { config } from "../config/env.js";
import { logger } from "../utils/logger.js";

let pollTimer = null;
let isRunning = false;

async function runOneCycle() {
  if (isRunning) return; // Prevent overlapping cycles
  isRunning = true;

  try {
    // Step 1: Get fresh match data
    await fetchLiveMatch();

    // Step 2: Calculate momentum from new data
    calculateMomentum();

    // Step 3: Generate AI insights (runs async, doesn't block)
    await refreshInsights();

  } catch (err) {
    logger.error("Polling cycle error", err);
  } finally {
    isRunning = false;
  }
}

export function startPolling() {
  logger.info(`Starting polling every ${config.pollIntervalMs / 1000}s...`);

  // Run immediately on start
  runOneCycle();

  // Then repeat
  pollTimer = setInterval(runOneCycle, config.pollIntervalMs);
}

export function stopPolling() {
  if (pollTimer) {
    clearInterval(pollTimer);
    pollTimer = null;
    logger.info("Polling stopped");
  }
}
