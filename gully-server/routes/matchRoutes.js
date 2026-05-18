// routes/matchRoutes.js

import { Router } from "express";
import { getLiveMatch, getMomentum, getStatus } from "../controllers/matchController.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const router = Router();

// GET /api/match/live     — full match state + insights + momentum
router.get("/live", asyncHandler(getLiveMatch));

// GET /api/match/momentum — momentum scores only
router.get("/momentum", asyncHandler(getMomentum));

// GET /api/match/status   — data layer health
router.get("/status", asyncHandler(getStatus));

export default router;
