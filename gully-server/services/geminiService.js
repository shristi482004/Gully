// services/geminiService.js
// All Gemini AI generation lives here.
// FIX: Uses "gemini-1.5-flash" — free-tier, fast, correct model string.
// "gemini-1.5-pro" caused 404 errors on the free v1beta endpoint.

import { askGemini } from "../config/gemini.js";
import { matchStore } from "../store/matchStore.js";
import { logger } from "../utils/logger.js";

// ─── Shared match context string ─────────────────────────────────────────────
function buildMatchContext(match) {
  return `
LIVE MATCH:
  ${match.team1} vs ${match.team2}
  Score: ${match.score} in ${match.overs} overs
  Venue: ${match.venue || "Unknown"}
  Status: ${match.status}

BATTING:
  ${match.batsman}: ${match.batsmanRuns} runs off ${match.batsmanBalls} balls (SR: ${match.batsmanStrikeRate})
  Partner: ${match.partnerName || "N/A"}: ${match.partnerRuns} off ${match.partnerBalls} balls

BOWLING:
  ${match.bowler}: ${match.bowlerFigures} (economy ${match.bowlerEconomy})

MOMENTUM:
  Current Run Rate: ${match.runRate}
  Required Run Rate: ${match.requiredRunRate || "N/A (1st innings)"}
`.trim();
}

// ─── 1. MAIN INSIGHTS (What Happened + Why It Matters) ───────────────────────
export async function generateInsights(match) {
  const ctx = buildMatchContext(match);
  const prompt = `
You are Gully — a fun, warm, Gen-Z-friendly IPL cricket AI for beginners and casual fans.
Your job: explain cricket like a smart friend, NOT like a commentator.
Be emotional, punchy, and simple. No jargon without explanation.

${ctx}

Generate a JSON object with EXACTLY these keys (no markdown, no backticks, raw JSON only):
{
  "whatHappened": "1-2 sentence punchy description of the most exciting recent moment",
  "whyItMatters": "2-3 sentence emotional explanation of why this matters — use simple language",
  "heroMoment": "One sentence calling out the standout player and what makes them special right now",
  "crowdMood": "One sentence describing the crowd energy and atmosphere",
  "beginnerTip": "One friendly sentence explaining ONE cricket concept visible in this match, in plain English"
}
`;

  logger.ai("Generating match insights...");
  const raw = await askGemini(prompt);
  return safeParseJSON(raw, defaultInsights(match));
}

// ─── 2. MULTILINGUAL COMMENTARY ──────────────────────────────────────────────
export async function generateCommentary(match, language = "english") {
  const ctx = buildMatchContext(match);

  const languageInstructions = {
    english: "Write in friendly, exciting modern English. Gen-Z energy. Short sentences.",
    hindi: "Write in Hindi (Devanagari script). Casual, excited, like a friend watching with you.",
    hinglish: "Write in Hinglish — mix of Hindi and English, like Indian social media. Fun and punchy.",
    genz: "Write in Gen-Z internet slang. Use 'ngl', 'lowkey', 'fr fr', 'he's built different', 'no cap'. Max hype.",
  };

  const instruction = languageInstructions[language] || languageInstructions.english;

  const prompt = `
You are Gully, an AI cricket companion.
${instruction}

${ctx}

Write a SHORT (2-3 sentence) live commentary of THIS moment.
Capture the energy, emotion, and importance of what's happening.
Do NOT be formal. Be a friend, not a broadcaster.
Return ONLY the commentary text, nothing else.
`;

  logger.ai(`Generating ${language} commentary...`);
  return await askGemini(prompt);
}

// ─── 3. "ASK GULLY" — free-form question answering ───────────────────────────
export async function answerQuestion(question, match) {
  const ctx = buildMatchContext(match);

  const prompt = `
You are Gully — a friendly AI cricket companion for people who are new to cricket.
You explain cricket simply, warmly, and without judgment.
Never say "that's a dumb question". Every question is valid.

${ctx}

The fan asks: "${question}"

Answer in 2-4 sentences. Use simple language. Be warm and encouraging.
If it's about strategy, explain WHY it matters emotionally, not just technically.
If you don't know something specific, give your best explanation based on the match context.
Return ONLY your answer text, no preamble.
`;

  logger.ai(`Answering question: "${question}"`);
  return await askGemini(prompt);
}

// ─── 4. STORY OF THE MATCH ───────────────────────────────────────────────────
export async function generateMatchStory(match) {
  const ctx = buildMatchContext(match);

  const prompt = `
You are Gully. Write a dramatic but simple "Story of the Match So Far" for casual fans.

${ctx}

Return a JSON object (raw JSON, no markdown):
{
  "headline": "A dramatic 8-word headline for this match moment",
  "story": "3-4 sentences telling the story of this match like a movie trailer — emotional, dramatic, simple",
  "hero": "The player who is the 'hero' right now and one sentence why",
  "villain": "The player causing the most damage to the opposition and one sentence why",
  "nextBigMoment": "What fans should watch for in the next few overs"
}
`;

  logger.ai("Generating match story...");
  const raw = await askGemini(prompt);
  return safeParseJSON(raw, { story: "Match story unavailable." });
}

// ─── 5. SHAREABLE CONTENT ────────────────────────────────────────────────────
export async function generateShareable(match) {
  const ctx = buildMatchContext(match);

  const prompt = `
You are Gully. Generate shareable cricket content for social media.

${ctx}

Return a JSON object (raw JSON, no markdown):
{
  "whatsapp": "A fun 1-2 line WhatsApp message to send to your cricket group right now",
  "instagram": "A punchy Instagram caption (with 3-4 relevant emojis) for this match moment",
  "twitter": "A tweet under 240 characters capturing the energy of this moment",
  "meme": "Describe a meme format that perfectly captures the current match situation"
}
`;

  logger.ai("Generating shareable content...");
  const raw = await askGemini(prompt);
  return safeParseJSON(raw, { whatsapp: "What a match! 🏏" });
}

// ─── 6. POLLING: Auto-generate insights every cycle ──────────────────────────
export async function refreshInsights() {
  const match = matchStore.match;
  if (!match) return;

  try {
    const insights = await generateInsights(match);
    matchStore.insights = {
      ...insights,
      generatedAt: new Date().toISOString(),
      language: "english",
    };
    logger.success("AI insights refreshed");
  } catch (err) {
    logger.error("Failed to refresh AI insights", err);
    // Keep existing insights — don't wipe them on AI failure
  }
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

function safeParseJSON(raw, fallback) {
  try {
    // Strip markdown code fences if present
    const cleaned = raw.replace(/```json|```/g, "").trim();
    return JSON.parse(cleaned);
  } catch {
    logger.warn("Could not parse Gemini JSON response — using fallback");
    return fallback;
  }
}

function defaultInsights(match) {
  return {
    whatHappened: `${match.batsman} is batting for ${match.team1} with the score at ${match.score}.`,
    whyItMatters: "Every run counts in this tense match.",
    heroMoment: `Watch ${match.batsman} — they're the key player right now.`,
    crowdMood: "The crowd is fully invested in every ball.",
    beginnerTip: "In cricket, the batting team tries to score as many runs as possible before 10 players get out.",
  };
}
