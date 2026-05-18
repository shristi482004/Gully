// services/momentumService.js
// Calculates batting momentum, pressure, excitement, and dominance.
// These scores power the AI prompts and the frontend mood indicators.
// Pure math — no API calls needed.

import { matchStore } from "../store/matchStore.js";
import { logger } from "../utils/logger.js";

// ─── Score 0–100 ─────────────────────────────────────────────────────────────

function calcBattingMomentum(match) {
  // High run rate + high strike rate + low wickets = high momentum
  const rrScore = Math.min((match.runRate / 14) * 40, 40); // 14 rr = max
  const srScore = Math.min((match.batsmanStrikeRate / 200) * 30, 30);
  const wicketPenalty = (match.score?.split("/")?.[1] || 0) * 4;
  return Math.max(0, Math.round(rrScore + srScore - wicketPenalty));
}

function calcPressureLevel(match) {
  // Pressure = how desperate is the batting side?
  const reqRr = parseFloat(match.requiredRunRate) || 0;
  const currRr = parseFloat(match.runRate) || 0;

  if (reqRr === 0) return 20; // No target (first innings), low pressure

  const gap = reqRr - currRr;
  // gap > 4 = extremely high pressure
  const pressure = Math.min(Math.round(50 + gap * 10), 100);
  return Math.max(0, pressure);
}

function calcExcitementScore(match) {
  // Excitement = high when game is close, lots of boundaries/wickets
  const boundaries = (match.batsmanFours || 0) + (match.batsmanSixes || 0) * 2;
  const boundaryBoost = Math.min(boundaries * 2, 40);
  const closeness = match.requiredRunRate
    ? Math.max(0, 40 - Math.abs(parseFloat(match.requiredRunRate) - parseFloat(match.runRate)) * 4)
    : 20;
  return Math.min(100, Math.round(boundaryBoost + closeness + 20));
}

function calcComebackProbability(match) {
  // Rough probability that batting side recovers
  const wickets = parseInt(match.score?.split("/")?.[1] || 0);
  const reqRr = parseFloat(match.requiredRunRate) || 0;
  const remainingWickets = 10 - wickets;

  if (reqRr === 0) return 50; // First innings

  // More wickets in hand + lower required RR = higher probability
  const wicketFactor = (remainingWickets / 10) * 50;
  const rrFactor = Math.max(0, 50 - reqRr * 3);
  return Math.min(100, Math.round(wicketFactor + rrFactor));
}

function calcDominanceShift(match) {
  // Positive = batters dominating, Negative = bowlers dominating
  const reqRr = parseFloat(match.requiredRunRate) || 0;
  const currRr = parseFloat(match.runRate) || 0;
  if (reqRr === 0) return currRr > 8 ? 1 : -1; // First innings
  return currRr > reqRr ? 1 : -1; // 1 = bat, -1 = bowl
}

function getMoodLabel(excitement, pressure) {
  if (excitement > 80) return "🔥 Electric";
  if (pressure > 80) return "😰 Tense";
  if (excitement > 60) return "🎉 Exciting";
  if (pressure > 60) return "😬 Nervous";
  if (excitement < 30 && pressure < 30) return "😴 Quiet";
  return "⚡ Engaging";
}

// ─── MAIN EXPORT ─────────────────────────────────────────────────────────────

export function calculateMomentum() {
  const match = matchStore.match;
  if (!match) return null;

  const batting = calcBattingMomentum(match);
  const pressure = calcPressureLevel(match);
  const excitement = calcExcitementScore(match);
  const comeback = calcComebackProbability(match);
  const dominance = calcDominanceShift(match);

  const momentum = {
    battingMomentum: batting,
    pressureLevel: pressure,
    excitementScore: excitement,
    comebackProbability: comeback,
    dominanceShift: dominance === 1 ? "batting" : "bowling",
    moodLabel: getMoodLabel(excitement, pressure),
    calculatedAt: new Date().toISOString(),
  };

  matchStore.momentum = momentum;
  logger.info(`Momentum: excitement=${excitement} pressure=${pressure} mood=${momentum.moodLabel}`);
  return momentum;
}
