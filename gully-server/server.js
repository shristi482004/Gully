// server.js
// Gully Backend — Entry Point
// ────────────────────────────────────────────
// Starts Express, registers middleware and routes,
// then kicks off the live match polling loop.

import "./config/env.js"; // Validate env vars first — exits early if missing
import express from "express";
import cors from "cors";

import { config } from "./config/env.js";
import { requestLogger } from "./middleware/requestLogger.js";
import { errorHandler } from "./middleware/errorHandler.js";
import matchRoutes from "./routes/matchRoutes.js";
import insightRoutes from "./routes/insightRoutes.js";
import { startPolling } from "./services/pollingService.js";
import { logger } from "./utils/logger.js";

const app = express();

// ─── Middleware ───────────────────────────────────────────────────────────────
app.use(cors({ origin: "*" })); // Tighten in production
app.use(express.json());
app.use(requestLogger);

// ─── Routes ──────────────────────────────────────────────────────────────────
app.use("/api/match", matchRoutes);
app.use("/api/insights", insightRoutes);

// Health ping
app.get("/health", (req, res) => {
  res.json({ status: "ok", service: "gully-server", version: "1.0.0" });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ success: false, error: `Route ${req.method} ${req.path} not found` });
});

// Centralized error handler (must be last)
app.use(errorHandler);

// ─── Start ───────────────────────────────────────────────────────────────────
app.listen(config.port, () => {
  logger.success(` Gully server running on http://localhost:${config.port}`);
  logger.info(`Poll interval: ${config.pollIntervalMs / 1000}s | Mock mode: ${config.useMockData}`);

  // Start the live data + AI polling loop
  startPolling();
});

export default app;
