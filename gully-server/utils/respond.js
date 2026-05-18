// utils/respond.js
// All API responses follow the same envelope structure:
// { success, data, error, meta }

export const respond = {
  ok(res, data, meta = {}) {
    return res.status(200).json({
      success: true,
      data,
      meta: {
        timestamp: new Date().toISOString(),
        ...meta,
      },
    });
  },

  notFound(res, message = "Not found") {
    return res.status(404).json({
      success: false,
      error: message,
    });
  },

  serverError(res, message = "Internal server error") {
    return res.status(500).json({
      success: false,
      error: message,
    });
  },

  badRequest(res, message = "Bad request") {
    return res.status(400).json({
      success: false,
      error: message,
    });
  },
};
