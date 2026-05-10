// src/modules/trip/trip.controller.js
import asyncHandler from "../../utils/asyncHandler.js";
import { sendSuccess, sendCreated } from "../../utils/apiResponse.js";
import * as tripService from "./trip.service.js";

export const listTripsController = asyncHandler(async (req, res) => {
  const trips = await tripService.listTrips(req.user.id);
  sendSuccess(res, { trips }, "Trips retrieved");
});

export const getTripController = asyncHandler(async (req, res) => {
  const trip = await tripService.getTripById(req.params.id, req.user.id);
  sendSuccess(res, { trip }, "Trip retrieved");
});

export const createTripController = asyncHandler(async (req, res) => {
  const trip = await tripService.createTrip(req.user.id, req.body);
  sendCreated(res, { trip }, "Trip created");
});

export const updateTripController = asyncHandler(async (req, res) => {
  const trip = await tripService.updateTrip(req.params.id, req.user.id, req.body);
  sendSuccess(res, { trip }, "Trip updated");
});

export const deleteTripController = asyncHandler(async (req, res) => {
  await tripService.deleteTrip(req.params.id, req.user.id);
  sendSuccess(res, null, "Trip deleted");
});

export const toggleShareController = asyncHandler(async (req, res) => {
  const result = await tripService.toggleShare(req.params.id, req.user.id);
  sendSuccess(res, result, result.isPublic ? "Trip is now public" : "Trip is now private");
});

export const getPublicTrip = asyncHandler(async (req, res) => {
  const trip = await tripService.getPublicTrip(req.params.shareToken);
  sendSuccess(res, { trip }, "Public itinerary retrieved");
});
