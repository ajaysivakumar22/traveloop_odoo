// src/modules/activity/activity.controller.js
import asyncHandler from "../../utils/asyncHandler.js";
import { sendSuccess, sendCreated } from "../../utils/apiResponse.js";
import * as activityService from "./activity.service.js";

export const listActivitiesController = asyncHandler(async (req, res) => {
  const activities = await activityService.listActivities(req.params.dayId, req.user.id);
  sendSuccess(res, { activities }, "Activities retrieved");
});

export const addActivityController = asyncHandler(async (req, res) => {
  const activity = await activityService.addActivity(req.params.dayId, req.user.id, req.body);
  sendCreated(res, { activity }, "Activity added");
});

export const updateActivityController = asyncHandler(async (req, res) => {
  const activity = await activityService.updateActivity(req.params.activityId, req.user.id, req.body);
  sendSuccess(res, { activity }, "Activity updated");
});

export const deleteActivityController = asyncHandler(async (req, res) => {
  await activityService.deleteActivity(req.params.activityId, req.user.id);
  sendSuccess(res, null, "Activity removed");
});

export const reorderActivitiesController = asyncHandler(async (req, res) => {
  await activityService.reorderActivities(req.body.activities, req.user.id);
  sendSuccess(res, null, "Activities reordered");
});
