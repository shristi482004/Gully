// store/matchStore.js
// Single source of truth for live match state.
// All services read from and write to this store.
// In a production app with multiple instances, replace with Redis.

import { mockMatch } from "../data/mockMatch.js";

export const matchStore = {
  // Current live match data (populated by cricketService)
  match: null,

  // AI-generated insights (populated by geminiService)
  insights: null,

  // Momentum scores (populated by momentumService)
  momentum: null,

  // Timestamp of last successful data fetch
  lastUpdated: null,

  // Whether we are currently using mock data
  usingMockData: false,

  // Polling error count (used to trigger fallback)
  errorCount: 0,

  // Max errors before switching to mock
  MAX_ERRORS: 3,

  // Reset to mock state
  useMock() {
    this.match = { ...mockMatch };
    this.usingMockData = true;
    this.lastUpdated = new Date().toISOString();
    console.log("📦 matchStore: switched to mock data");
  },
};
