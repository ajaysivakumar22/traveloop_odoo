// src/utils/apiResponse.js
// Standard API response shape for all endpoints.
// Every controller response goes through one of these helpers.
// Keeps the response format consistent across the entire API.
//
// Shape:
// {
//   "success": true | false,
//   "data":    object | null,
//   "message": "Human-readable message",
//   "error":   null | string
// }

/**
 * Send a successful response.
 * @param {Response} res - Express response object
 * @param {object}   data - Payload to return
 * @param {string}   message - Human-readable success message
 * @param {number}   statusCode - HTTP status (default 200)
 */
export const sendSuccess = (res, data, message = "Success", statusCode = 200) =>
  res.status(statusCode).json({ success: true, data, message, error: null });

/**
 * Send a created (201) response.
 * @param {Response} res
 * @param {object}   data
 * @param {string}   message
 */
export const sendCreated = (res, data, message = "Created") =>
  sendSuccess(res, data, message, 201);

/**
 * Send an error response.
 * @param {Response} res
 * @param {string}   message - Error description
 * @param {number}   statusCode - HTTP status (default 500)
 */
export const sendError = (res, message = "Internal server error", statusCode = 500) =>
  res.status(statusCode).json({ success: false, data: null, message, error: message });
