// controllers/matchController.js
// Handles all /api/match/* routes.

import { matchStore } from "../store/matchStore.js";
import { calculateMomentum } from "../services/momentumService.js";
import { respond } from "../utils/respond.js";

// GET /api/match/live
// Returns current match state + insights + momentum in one response
export function getLiveMatch(req, res) {
  if (!matchStore.match) {
    return respond.notFound(res, "No live match data available yet. Try again in a moment.");
  }

  return respond.ok(res, {
    match: matchStore.match,
    insights: matchStore.insights,
    momentum: matchStore.momentum,
  }, {
    usingMockData: matchStore.usingMockData,
    lastUpdated: matchStore.lastUpdated,
  });
}

// GET /api/match/momentum
// Returns only momentum scores (lightweight, fast)
export function getMomentum(req, res) {
  if (!matchStore.match) {
    return respond.notFound(res, "No match data to calculate momentum from.");
  }

  // Recalculate on request for freshness
  const momentum = calculateMomentum();
  return respond.ok(res, { momentum });
}

// GET /api/match/status
// Health check for the data layer
export function getStatus(req, res) {
  return respond.ok(res, {
    hasMatch: !!matchStore.match,
    usingMockData: matchStore.usingMockData,
    errorCount: matchStore.errorCount,
    lastUpdated: matchStore.lastUpdated,
  });
}
