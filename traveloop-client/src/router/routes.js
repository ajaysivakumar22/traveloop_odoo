// src/router/routes.js — Path constants (never hardcode route strings elsewhere)
export const ROUTES = {
  HOME:        "/",
  LOGIN:       "/login",
  REGISTER:    "/register",
  DASHBOARD:   "/dashboard",
  CREATE_TRIP: "/trips/new",
  TRIP:        "/trips/:tripId",
  ITINERARY:   "/trips/:tripId/itinerary",
  BUDGET:      "/trips/:tripId/budget",
  PACKING:     "/trips/:tripId/packing",
  NOTES:       "/trips/:tripId/notes",
  PUBLIC_TRIP: "/share/:shareToken",
  NOT_FOUND:   "*",
};

// Helper to build dynamic paths
export const buildPath = (route, params = {}) =>
  Object.entries(params).reduce(
    (path, [key, val]) => path.replace(`:${key}`, val),
    route
  );
