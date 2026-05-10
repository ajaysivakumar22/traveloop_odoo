// src/modules/activity/activity.routes.js
// Activity routes are mounted as sub-routes of trips in trip.routes.js.
// This file exists as a placeholder for standalone mounting if needed.
import { Router } from "express";
import protect from "../../middlewares/auth.middleware.js";
import {
  listActivitiesController,
  addActivityController,
  updateActivityController,
  deleteActivityController,
  reorderActivitiesController,
} from "./activity.controller.js";

const router = Router({ mergeParams: true });
router.use(protect);

router.get("/",       listActivitiesController);
router.post("/",      addActivityController);
router.patch("/reorder", reorderActivitiesController);
router.patch("/:activityId",  updateActivityController);
router.delete("/:activityId", deleteActivityController);

export default router;
