// src/modules/itinerary/itinerary.controller.js
import asyncHandler from "../../utils/asyncHandler.js";
import { sendSuccess, sendCreated } from "../../utils/apiResponse.js";
import * as itineraryService from "./itinerary.service.js";

export const addCityController = asyncHandler(async (req, res) => {
  const city = await itineraryService.addCity(req.params.id, req.user.id, req.body);
  sendCreated(res, { city }, "City added");
});

export const updateCityController = asyncHandler(async (req, res) => {
  const city = await itineraryService.updateCity(req.params.cityId, req.user.id, req.body);
  sendSuccess(res, { city }, "City updated");
});

export const deleteCityController = asyncHandler(async (req, res) => {
  await itineraryService.deleteCity(req.params.cityId, req.user.id);
  sendSuccess(res, null, "City removed");
});

export const reorderCitiesController = asyncHandler(async (req, res) => {
  await itineraryService.reorderCities(req.body.cities, req.user.id);
  sendSuccess(res, null, "Cities reordered");
});
