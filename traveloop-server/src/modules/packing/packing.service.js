// src/modules/packing/packing.service.js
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

export const getPackingList = async (tripId, userId) => {
  await tripOwnership(tripId, userId);
  return prisma.packingItem.findMany({
    where: { tripId },
    orderBy: { order: "asc" },
  });
};

export const addPackingItem = async (tripId, userId, data) => {
  await tripOwnership(tripId, userId);
  const last = await prisma.packingItem.findFirst({
    where: { tripId },
    orderBy: { order: "desc" },
  });
  const order = data.order ?? (last ? last.order + 1 : 0);
  return prisma.packingItem.create({ data: { ...data, order, tripId } });
};

export const updatePackingItem = async (itemId, userId, data) => {
  const item = await prisma.packingItem.findFirst({
    where: { id: itemId, trip: { userId } },
  });
  if (!item) {
    const err = new Error("Packing item not found");
    err.status = 404;
    throw err;
  }
  return prisma.packingItem.update({ where: { id: itemId }, data });
};

export const deletePackingItem = async (itemId, userId) => {
  const item = await prisma.packingItem.findFirst({
    where: { id: itemId, trip: { userId } },
  });
  if (!item) {
    const err = new Error("Packing item not found");
    err.status = 404;
    throw err;
  }
  return prisma.packingItem.delete({ where: { id: itemId } });
};

export const reorderPackingItems = async (items, tripId, userId) => {
  await tripOwnership(tripId, userId);
  const updates = items.map(({ id, order }) =>
    prisma.packingItem.updateMany({ where: { id, tripId }, data: { order } })
  );
  return prisma.$transaction(updates);
};
