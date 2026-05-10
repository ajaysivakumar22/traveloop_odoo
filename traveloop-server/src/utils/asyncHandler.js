// src/utils/asyncHandler.js
// Wrap async route handlers to eliminate try/catch boilerplate.
// Any thrown error (or rejected promise) is forwarded to Express's
// next(err) → errorMiddleware automatically.
//
// Usage:
//   router.get('/trips', asyncHandler(tripController.listTrips));

/**
 * @param {Function} fn - Async Express route handler
 * @returns {Function} Wrapped handler that catches errors and calls next(err)
 */
const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);

export default asyncHandler;
