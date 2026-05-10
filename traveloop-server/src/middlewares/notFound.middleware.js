// src/middlewares/notFound.middleware.js
// 404 handler — registered BEFORE the global error handler in app.js.
// Catches any request that didn't match a registered route.

const notFoundMiddleware = (req, res) => {
  res.status(404).json({
    success: false,
    data: null,
    message: `Cannot ${req.method} ${req.originalUrl}`,
    error: "Route not found",
  });
};

export default notFoundMiddleware;
