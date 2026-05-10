// src/modules/packing/packing.controller.js
import asyncHandler from "../../utils/asyncHandler.js";
import { sendSuccess, sendCreated } from "../../utils/apiResponse.js";
import * as packingService from "./packing.service.js";

export const getPackingController = asyncHandler(async (req, res) => {
  const items = await packingService.getPackingList(req.params.tripId, req.user.id);
  sendSuccess(res, { items }, "Packing list retrieved");
});

export const addPackingItemController = asyncHandler(async (req, res) => {
  const item = await packingService.addPackingItem(req.params.tripId, req.user.id, req.body);
  sendCreated(res, { item }, "Packing item added");
});

export const updatePackingItemController = asyncHandler(async (req, res) => {
  const item = await packingService.updatePackingItem(req.params.id, req.user.id, req.body);
  sendSuccess(res, { item }, "Packing item updated");
});

export const deletePackingItemController = asyncHandler(async (req, res) => {
  await packingService.deletePackingItem(req.params.id, req.user.id);
  sendSuccess(res, null, "Packing item removed");
});

export const reorderPackingController = asyncHandler(async (req, res) => {
  await packingService.reorderPackingItems(req.body.items, req.params.tripId, req.user.id);
  sendSuccess(res, null, "Packing list reordered");
});
