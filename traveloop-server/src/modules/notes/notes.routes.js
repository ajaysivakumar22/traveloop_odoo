// src/modules/notes/notes.routes.js
// Mounted at /api/v1/trips/:tripId/notes by routes/index.js
import { Router } from "express";
import protect from "../../middlewares/auth.middleware.js";
import validate from "../../middlewares/validate.middleware.js";
import { createNoteSchema, updateNoteSchema } from "./notes.schema.js";
import {
  getNotesController,
  createNoteController,
  updateNoteController,
  deleteNoteController,
} from "./notes.controller.js";

const router = Router({ mergeParams: true });
router.use(protect);

router.get("/",      getNotesController);
router.post("/",     validate(createNoteSchema), createNoteController);
router.patch("/:id", validate(updateNoteSchema), updateNoteController);
router.delete("/:id", deleteNoteController);

export default router;
