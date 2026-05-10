// src/modules/budget/budget.service.js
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

export const getBudget = async (tripId, userId) => {
  await tripOwnership(tripId, userId);
  const items = await prisma.budgetItem.findMany({
    where: { tripId },
    orderBy: { createdAt: "asc" },
  });
  const total = items.reduce((sum, item) => sum + item.amount, 0);
  return { items, total };
};

export const addBudgetItem = async (tripId, userId, data) => {
  await tripOwnership(tripId, userId);
  return prisma.budgetItem.create({ data: { ...data, tripId } });
};

export const updateBudgetItem = async (itemId, userId, data) => {
  const item = await prisma.budgetItem.findFirst({
    where: { id: itemId, trip: { userId } },
  });
  if (!item) {
    const err = new Error("Budget item not found");
    err.status = 404;
    throw err;
  }
  return prisma.budgetItem.update({ where: { id: itemId }, data });
};

export const deleteBudgetItem = async (itemId, userId) => {
  const item = await prisma.budgetItem.findFirst({
    where: { id: itemId, trip: { userId } },
  });
  if (!item) {
    const err = new Error("Budget item not found");
    err.status = 404;
    throw err;
  }
  return prisma.budgetItem.delete({ where: { id: itemId } });
};
