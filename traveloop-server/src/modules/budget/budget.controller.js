// src/modules/budget/budget.controller.js
import asyncHandler from "../../utils/asyncHandler.js";
import { sendSuccess, sendCreated } from "../../utils/apiResponse.js";
import * as budgetService from "./budget.service.js";

export const getBudgetController = asyncHandler(async (req, res) => {
  const budget = await budgetService.getBudget(req.params.tripId, req.user.id);
  sendSuccess(res, budget, "Budget retrieved");
});

export const addBudgetItemController = asyncHandler(async (req, res) => {
  const item = await budgetService.addBudgetItem(req.params.tripId, req.user.id, req.body);
  sendCreated(res, { item }, "Budget item added");
});

export const updateBudgetItemController = asyncHandler(async (req, res) => {
  const item = await budgetService.updateBudgetItem(req.params.id, req.user.id, req.body);
  sendSuccess(res, { item }, "Budget item updated");
});

export const deleteBudgetItemController = asyncHandler(async (req, res) => {
  await budgetService.deleteBudgetItem(req.params.id, req.user.id);
  sendSuccess(res, null, "Budget item removed");
});
