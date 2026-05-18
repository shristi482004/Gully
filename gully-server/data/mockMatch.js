// data/mockMatch.js
// Used when RAPID_API_KEY is missing, quota is exceeded, or USE_MOCK_DATA=true.
// Realistic enough to develop and test all AI features against.

export const mockMatch = {
  matchId: "mock_001",
  team1: "Royal Challengers Bengaluru",
  team2: "Mumbai Indians",
  score: "174/4",
  overs: "18.2",
  status: "RCB need 14 more runs in 10 balls",
  venue: "M. Chinnaswamy Stadium, Bengaluru",
  matchFormat: "T20",
  matchType: "IPL",
  isMock: true,

  // Batting
  batsman: "Virat Kohli",
  batsmanRuns: 84,
  batsmanBalls: 52,
  batsmanFours: 9,
  batsmanSixes: 3,
  batsmanStrikeRate: 161.5,

  partnerName: "Glenn Maxwell",
  partnerRuns: 12,
  partnerBalls: 8,

  // Bowling
  bowler: "Jasprit Bumrah",
  bowlerFigures: "3.2-0-24-2",
  bowlerEconomy: 7.2,

  // Match context
  runRate: 9.48,
  requiredRunRate: 8.4,
  lastWicketInfo: "Du Plessis c Rohit b Bumrah 31 (24)",
  recentBalls: ["1", "4", "W", "1", "6", "2"],

  // Momentum data (used by momentum engine)
  wicketsLast5Overs: 2,
  runsLast5Overs: 62,
  boundariesLast5Overs: 8,
  dotBallsLast5Overs: 6,
};
