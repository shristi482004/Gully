// config/gemini.js
// Creates a single shared Gemini client used across all services.
// FIX: The correct model name is "gemini-1.5-flash" (not "gemini-1.5-pro")
// for the v1beta API. "gemini-1.5-pro" returns 404 on the free tier.

import { GoogleGenerativeAI } from "@google/generative-ai";
import { config } from "./env.js";

const genAI = new GoogleGenerativeAI(config.geminiApiKey);

// gemini-1.5-flash: fast, free-tier friendly, great for real-time use cases
// gemini-1.5-pro: slower, higher quality — use for storytelling if you upgrade
export const geminiModel = genAI.getGenerativeModel({
  model: "gemini-2.5-flash",
});

// Helper: call Gemini with a prompt, return plain text string
export async function askGemini(prompt) {
  const result = await geminiModel.generateContent(prompt);
  const response = await result.response;
  return response.text().trim();
}
