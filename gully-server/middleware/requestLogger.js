// middleware/requestLogger.js
// Logs every incoming request with method, path, and response time.

export function requestLogger(req, res, next) {
  const start = Date.now();
  res.on("finish", () => {
    const ms = Date.now() - start;
    const emoji = res.statusCode < 400 ? "→" : "✗";
    console.log(`[${new Date().toISOString()}] ${emoji} ${req.method} ${req.path} ${res.statusCode} (${ms}ms)`);
  });
  next();
}
