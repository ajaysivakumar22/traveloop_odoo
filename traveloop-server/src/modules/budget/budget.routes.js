// src/modules/budget/budget.routes.js
// Mounted at /api/v1/trips/:tripId/budget by routes/index.js
import { Router } from "express";
import protect from "../../middlewares/auth.middleware.js";
import validate from "../../middlewares/validate.middleware.js";
import { addBudgetItemSchema, updateBudgetItemSchema } from "./budget.schema.js";
import {
  getBudgetController,
  addBudgetItemController,
  updateBudgetItemController,
  deleteBudgetItemController,
} from "./budget.controller.js";

const router = Router({ mergeParams: true }); // Access :tripId from parent
router.use(protect);

router.get("/",     getBudgetController);
router.post("/",    validate(addBudgetItemSchema),    addBudgetItemController);
router.patch("/:id", validate(updateBudgetItemSchema), updateBudgetItemController);
router.delete("/:id", deleteBudgetItemController);

export default router;
