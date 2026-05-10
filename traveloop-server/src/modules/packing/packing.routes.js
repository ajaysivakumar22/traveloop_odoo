// src/modules/packing/packing.routes.js
// Mounted at /api/v1/trips/:tripId/packing by routes/index.js
import { Router } from "express";
import protect from "../../middlewares/auth.middleware.js";
import validate from "../../middlewares/validate.middleware.js";
import { addPackingItemSchema, updatePackingItemSchema, reorderPackingSchema } from "./packing.schema.js";
import {
  getPackingController,
  addPackingItemController,
  updatePackingItemController,
  deletePackingItemController,
  reorderPackingController,
} from "./packing.controller.js";

const router = Router({ mergeParams: true });
router.use(protect);

router.get("/",          getPackingController);
router.post("/",         validate(addPackingItemSchema),    addPackingItemController);
router.patch("/reorder", validate(reorderPackingSchema),   reorderPackingController);
router.patch("/:id",     validate(updatePackingItemSchema), updatePackingItemController);
router.delete("/:id",    deletePackingItemController);

export default router;
