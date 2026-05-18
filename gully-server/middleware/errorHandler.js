// middleware/errorHandler.js
// Centralized Express error handler. Must be registered LAST in server.js.

import { logger } from "../utils/logger.js";

export function errorHandler(err, req, res, next) {
  logger.error(`Unhandled error on ${req.method} ${req.path}`, err);

  const status = err.status || err.statusCode || 500;
  const message = err.message || "Internal server error";

  res.status(status).json({
    success: false,
    error: message,
    ...(process.env.NODE_ENV === "development" && { stack: err.stack }),
  });
}
