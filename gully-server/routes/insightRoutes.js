// routes/insightRoutes.js

import { Router } from "express";
import {
  getCachedInsights,
  getFreshInsights,
  getCommentary,
  getMatchStory,
  getShareable,
  askGully,
} from "../controllers/insightController.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const router = Router();

// GET  /api/insights              — cached insights (fast)
router.get("/", asyncHandler(getCachedInsights));

// GET  /api/insights/fresh        — force Gemini refresh (slower)
router.get("/fresh", asyncHandler(getFreshInsights));

// GET  /api/insights/commentary?language=english|hindi|hinglish|genz
router.get("/commentary", asyncHandler(getCommentary));

// GET  /api/insights/story        — story of the match
router.get("/story", asyncHandler(getMatchStory));

// GET  /api/insights/shareable    — WhatsApp/Instagram/Twitter content
router.get("/shareable", asyncHandler(getShareable));

// POST /api/insights/ask          — body: { question: "..." }
router.post("/ask", asyncHandler(askGully));

export default router;
