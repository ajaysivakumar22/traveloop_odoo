// src/routes/index.js
// Master router — single file that mounts all module routers.
// This is the ONLY file app.js needs to import for routing.
// Adding a new feature = add one import + one router.use() here.

import { Router } from "express";
import authRoutes    from "../modules/auth/auth.routes.js";
import userRoutes    from "../modules/user/user.routes.js";
import tripRoutes    from "../modules/trip/trip.routes.js";
import budgetRoutes  from "../modules/budget/budget.routes.js";
import packingRoutes from "../modules/packing/packing.routes.js";
import notesRoutes   from "../modules/notes/notes.routes.js";
import { getPublicTrip } from "../modules/trip/trip.controller.js";

const router = Router();

// ── Health check ──────────────────────────────────────────────────────────────
router.get("/health", (_req, res) => {
  res.json({
    success: true,
    message: "Traveloop API is running 🌍",
    timestamp: new Date().toISOString(),
    version: "1.0.0",
  });
});

// ── Auth ──────────────────────────────────────────────────────────────────────
router.use("/auth", authRoutes);

// ── Users ─────────────────────────────────────────────────────────────────────
router.use("/users", userRoutes);

// ── Public itinerary (no auth) ────────────────────────────────────────────────
router.get("/share/:shareToken", getPublicTrip);

// ── Protected features ────────────────────────────────────────────────────────
// Trip routes include city and activity sub-routes
router.use("/trips", tripRoutes);

// Sub-resource routes — nested under trips for clear ownership
// e.g. GET /trips/:tripId/budget, POST /trips/:tripId/packing
router.use("/trips/:tripId/budget",  budgetRoutes);
router.use("/trips/:tripId/packing", packingRoutes);
router.use("/trips/:tripId/notes",   notesRoutes);

export default router;
