// controllers/insightController.js
// Handles all /api/insights/* routes — AI-generated content.

import { matchStore } from "../store/matchStore.js";
import {
  generateInsights,
  generateCommentary,
  generateMatchStory,
  generateShareable,
  answerQuestion,
} from "../services/geminiService.js";
import { respond } from "../utils/respond.js";

const VALID_LANGUAGES = ["english", "hindi", "hinglish", "genz"];

// GET /api/insights
// Returns cached AI insights (fast — no Gemini call)
export function getCachedInsights(req, res) {
  if (!matchStore.insights) {
    return respond.notFound(res, "Insights not generated yet. Check back shortly.");
  }
  return respond.ok(res, { insights: matchStore.insights });
}

// GET /api/insights/fresh
// Forces a fresh Gemini call (slower but always current)
export async function getFreshInsights(req, res) {
  if (!matchStore.match) {
    return respond.notFound(res, "No match data available.");
  }
  const insights = await generateInsights(matchStore.match);
  matchStore.insights = { ...insights, generatedAt: new Date().toISOString() };
  return respond.ok(res, { insights });
}

// GET /api/insights/commentary?language=english
export async function getCommentary(req, res) {
  const language = (req.query.language || "english").toLowerCase();

  if (!VALID_LANGUAGES.includes(language)) {
    return respond.badRequest(res, `Invalid language. Choose from: ${VALID_LANGUAGES.join(", ")}`);
  }

  if (!matchStore.match) {
    return respond.notFound(res, "No match data available.");
  }

  const commentary = await generateCommentary(matchStore.match, language);
  return respond.ok(res, { language, commentary });
}

// GET /api/insights/story
export async function getMatchStory(req, res) {
  if (!matchStore.match) {
    return respond.notFound(res, "No match data available.");
  }
  const story = await generateMatchStory(matchStore.match);
  return respond.ok(res, { story });
}

// GET /api/insights/shareable
export async function getShareable(req, res) {
  if (!matchStore.match) {
    return respond.notFound(res, "No match data available.");
  }
  const shareable = await generateShareable(matchStore.match);
  return respond.ok(res, { shareable });
}

// POST /api/insights/ask
// Body: { question: "Why is everyone cheering?" }
export async function askGully(req, res) {
  const { question } = req.body;

  if (!question || typeof question !== "string" || question.trim().length === 0) {
    return respond.badRequest(res, "Please provide a question in the request body: { question: '...' }");
  }

  if (question.trim().length > 500) {
    return respond.badRequest(res, "Question is too long. Keep it under 500 characters.");
  }

  if (!matchStore.match) {
    return respond.notFound(res, "No match data available to answer questions about.");
  }

  const answer = await answerQuestion(question.trim(), matchStore.match);
  return respond.ok(res, { question: question.trim(), answer });
}
