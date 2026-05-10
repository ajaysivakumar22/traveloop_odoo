// src/modules/notes/notes.service.js
import prisma from "../../config/db.js";

const tripOwnership = async (tripId, userId) => {
  const trip = await prisma.trip.findFirst({ where: { id: tripId, userId, deletedAt: null } });
  if (!trip) {
    const err = new Error("Trip not found");
    err.status = 404;
    throw err;
  }
  return trip;
};

export const getNotes = async (tripId, userId) => {
  await tripOwnership(tripId, userId);
  return prisma.tripNote.findMany({
    where: { tripId },
    orderBy: { createdAt: "desc" },
  });
};

export const createNote = async (tripId, userId, data) => {
  await tripOwnership(tripId, userId);
  return prisma.tripNote.create({ data: { ...data, tripId } });
};

export const updateNote = async (noteId, userId, data) => {
  const note = await prisma.tripNote.findFirst({
    where: { id: noteId, trip: { userId } },
  });
  if (!note) {
    const err = new Error("Note not found");
    err.status = 404;
    throw err;
  }
  return prisma.tripNote.update({ where: { id: noteId }, data });
};

export const deleteNote = async (noteId, userId) => {
  const note = await prisma.tripNote.findFirst({
    where: { id: noteId, trip: { userId } },
  });
  if (!note) {
    const err = new Error("Note not found");
    err.status = 404;
    throw err;
  }
  return prisma.tripNote.delete({ where: { id: noteId } });
};
