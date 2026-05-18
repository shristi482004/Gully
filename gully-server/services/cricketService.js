// services/cricketService.js
// Fetches live IPL match data from Cricbuzz via RapidAPI.
// Falls back to mock data on quota exceeded (429) or repeated failures.
//
// FIXED ENDPOINTS:
//   Live matches:  GET /matches/v1/live
//   Scorecard:     GET /mcenter/v1/{matchId}/scorecard   ← was /hscard (404)

import axios from "axios";
import { matchStore } from "../store/matchStore.js";
import { config } from "../config/env.js";
import { logger } from "../utils/logger.js";
import { mockMatch } from "../data/mockMatch.js";

const BASE_URL = "https://cricbuzz-cricket.p.rapidapi.com";

const headers = {
  "x-rapidapi-key": config.rapidApiKey,
  "x-rapidapi-host": "cricbuzz-cricket.p.rapidapi.com",
};

// ─── STEP 1: Fetch live matches list ────────────────────────────────────────
async function fetchLiveMatchList() {
  const res = await axios.get(`${BASE_URL}/matches/v1/live`, { headers });
  return res.data.typeMatches || [];
}

// ─── STEP 2: Extract first playable match ───────────────────────────────────
function extractFirstMatch(typeMatches) {
  for (const type of typeMatches) {
    for (const series of type.seriesMatches || []) {
      const wrapper = series.seriesAdWrapper;
      if (wrapper?.matches?.length) {
        const match = wrapper.matches[0];
        const matchId = match?.matchInfo?.matchId;
        if (matchId) return { matchId, matchInfo: match };
      }
    }
  }
  return null;
}

// ─── STEP 3: Fetch scorecard for a match ────────────────────────────────────
// FIX: endpoint is /scorecard not /hscard
async function fetchScorecard(matchId) {
  const res = await axios.get(
    `${BASE_URL}/mcenter/v1/${matchId}/scorecard`,
    { headers }
  );
  return res.data;
}

// ─── STEP 4: Parse scorecard into clean match state ─────────────────────────
function parseMatchState(matchInfo, scoreData) {
  const info = matchInfo.matchInfo;
  const scoreCard = scoreData.scoreCard || [];
  // Use the most recent innings (last in the array)
  const innings = scoreCard[scoreCard.length - 1] || scoreCard[0];

  if (!innings) return null;

  const batsmen = innings.batTeamDetails?.batsmenData
    ? Object.values(innings.batTeamDetails.batsmenData)
    : [];

  // Find currently batting players (not dismissed)
  const activeBatsmen = batsmen.filter((b) => b.outDesc === "" || !b.outDesc);
  const batsman = activeBatsmen[0] || batsmen[0];
  const partner = activeBatsmen[1] || batsmen[1];

  const bowlers = innings.bowlTeamDetails?.bowlersData
    ? Object.values(innings.bowlTeamDetails.bowlersData)
    : [];
  // Current bowler = last in the list
  const bowler = bowlers[bowlers.length - 1];

  const scoreDetails = innings.scoreDetails || {};

  return {
    matchId: info.matchId,
    team1: info.team1?.teamName || "Team 1",
    team2: info.team2?.teamName || "Team 2",
    score: `${scoreDetails.runs || 0}/${scoreDetails.wickets || 0}`,
    overs: scoreDetails.overs || "0",
    status: info.status || "Live",
    venue: info.venueInfo?.ground || "Unknown Venue",
    matchFormat: info.matchFormat || "T20",
    matchType: "IPL",
    isMock: false,

    batsman: batsman?.batName || "Unknown",
    batsmanRuns: batsman?.runs || 0,
    batsmanBalls: batsman?.balls || 0,
    batsmanFours: batsman?.fours || 0,
    batsmanSixes: batsman?.sixes || 0,
    batsmanStrikeRate: batsman?.strikeRate || 0,

    partnerName: partner?.batName || null,
    partnerRuns: partner?.runs || 0,
    partnerBalls: partner?.balls || 0,

    bowler: bowler?.bowlName || "Unknown",
    bowlerFigures: bowler
      ? `${bowler.overs}-${bowler.maidens}-${bowler.runs}-${bowler.wickets}`
      : "0-0-0-0",
    bowlerEconomy: bowler?.economy || 0,

    runRate: scoreDetails.runRate || 0,
    requiredRunRate: scoreDetails.reqRunRate || 0,

    // Raw data for momentum engine
    wicketsLast5Overs: 0, // Cricbuzz free tier doesn't give this directly
    runsLast5Overs: 0,
  };
}

// ─── MAIN EXPORT: fetchLiveMatch ─────────────────────────────────────────────
export async function fetchLiveMatch() {
  // Hard override: use mock if no API key or flag set
  if (config.useMockData) {
    logger.info("Using mock match data (USE_MOCK_DATA=true or no API key)");
    matchStore.match = { ...mockMatch };
    matchStore.usingMockData = true;
    matchStore.lastUpdated = new Date().toISOString();
    return;
  }

  try {
    const typeMatches = await fetchLiveMatchList();

    if (!typeMatches.length) {
      logger.warn("No live matches found — using mock data");
      matchStore.useMock();
      return;
    }

    const found = extractFirstMatch(typeMatches);

    if (!found) {
      logger.warn("Could not extract a match — using mock data");
      matchStore.useMock();
      return;
    }

    logger.info(`Live match found — ID: ${found.matchId}`);

    const scoreData = await fetchScorecard(found.matchId);
    const matchState = parseMatchState(found.matchInfo, scoreData);

    if (!matchState) {
      logger.warn("Could not parse match state — using mock data");
      matchStore.useMock();
      return;
    }

    matchStore.match = matchState;
    matchStore.usingMockData = false;
    matchStore.lastUpdated = new Date().toISOString();
    matchStore.errorCount = 0;
    logger.success(`Match data updated: ${matchState.team1} vs ${matchState.team2} | ${matchState.score}`);

  } catch (err) {
    matchStore.errorCount += 1;

    // 429 = quota exceeded — stop hitting the API, switch to mock permanently
    if (err.response?.status === 429) {
      logger.error("API quota exceeded (429) — switching to mock data permanently this session", err);
      config.useMockData = true;
      matchStore.useMock();
      return;
    }

    // After 3 failures, switch to mock
    if (matchStore.errorCount >= matchStore.MAX_ERRORS) {
      logger.error(`${matchStore.errorCount} consecutive API errors — switching to mock data`, err);
      matchStore.useMock();
    } else {
      logger.error(`Cricket API error (attempt ${matchStore.errorCount}/${matchStore.MAX_ERRORS})`, err);
    }
  }
}
