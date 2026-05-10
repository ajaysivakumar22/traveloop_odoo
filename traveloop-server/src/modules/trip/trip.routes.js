// src/modules/trip/trip.routes.js
// Trip routes + nested city and activity sub-routes.
// All routes require authentication.

import { Router } from "express";
import protect from "../../middlewares/auth.middleware.js";
import validate from "../../middlewares/validate.middleware.js";
import { createTripSchema, updateTripSchema } from "./trip.schema.js";
import {
  listTripsController,
  getTripController,
  createTripController,
  updateTripController,
  deleteTripController,
  toggleShareController,
} from "./trip.controller.js";

// City + Activity sub-routes
import { Router as CityRouter } from "express";
import {
  addCityController,
  updateCityController,
  deleteCityController,
  reorderCitiesController,
} from "../itinerary/itinerary.controller.js";
import {
  addActivityController,
  updateActivityController,
  deleteActivityController,
  reorderActivitiesController,
  listActivitiesController,
} from "../activity/activity.controller.js";

const router = Router();

// All trip routes are protected
router.use(protect);

// ── Trips ──────────────────────────────────────────────────────────────────────
router.get("/",       listTripsController);
router.post("/",      validate(createTripSchema), createTripController);
router.get("/:id",    getTripController);
router.patch("/:id",  validate(updateTripSchema),  updateTripController);
router.delete("/:id", deleteTripController);

// ── Share ──────────────────────────────────────────────────────────────────────
router.post("/:id/share", toggleShareController);

// ── Cities (nested under trip) ─────────────────────────────────────────────────
router.post("/:id/cities",       addCityController);
router.patch("/cities/reorder",  reorderCitiesController);
router.patch("/cities/:cityId",  updateCityController);
router.delete("/cities/:cityId", deleteCityController);

// ── Activities (nested under day) ─────────────────────────────────────────────
router.get("/days/:dayId/activities",    listActivitiesController);
router.post("/days/:dayId/activities",   addActivityController);
router.patch("/activities/reorder",      reorderActivitiesController);
router.patch("/activities/:activityId",  updateActivityController);
router.delete("/activities/:activityId", deleteActivityController);

export default router;
