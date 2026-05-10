// src/modules/notes/notes.controller.js
import asyncHandler from "../../utils/asyncHandler.js";
import { sendSuccess, sendCreated } from "../../utils/apiResponse.js";
import * as notesService from "./notes.service.js";

export const getNotesController = asyncHandler(async (req, res) => {
  const notes = await notesService.getNotes(req.params.tripId, req.user.id);
  sendSuccess(res, { notes }, "Notes retrieved");
});

export const createNoteController = asyncHandler(async (req, res) => {
  const note = await notesService.createNote(req.params.tripId, req.user.id, req.body);
  sendCreated(res, { note }, "Note created");
});

export const updateNoteController = asyncHandler(async (req, res) => {
  const note = await notesService.updateNote(req.params.id, req.user.id, req.body);
  sendSuccess(res, { note }, "Note updated");
});

export const deleteNoteController = asyncHandler(async (req, res) => {
  await notesService.deleteNote(req.params.id, req.user.id);
  sendSuccess(res, null, "Note deleted");
});
