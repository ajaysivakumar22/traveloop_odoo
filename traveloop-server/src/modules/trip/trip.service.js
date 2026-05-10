// src/modules/trip/trip.service.js
// Trip business logic — all DB operations go through here.
// Ownership is always enforced: userId is checked on every query.

import prisma from "../../config/db.js";
import { generateShareToken } from "../../utils/generateShareToken.js";

/**
 * List all (non-deleted) trips owned by the user.
 */
export const listTrips = async (userId) =>
  prisma.trip.findMany({
    where: { userId, deletedAt: null },
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      title: true,
      description: true,
      coverImage: true,
      startDate: true,
      endDate: true,
      currency: true,
      status: true,
      isPublic: true,
      shareToken: true,
      createdAt: true,
      _count: { select: { cities: true, budgetItems: true } },
    },
  });

/**
 * Get a single trip with its full nested data.
 * Throws 404 if not found or not owned by user.
 */
export const getTripById = async (tripId, userId) => {
  const trip = await prisma.trip.findFirst({
    where: { id: tripId, userId, deletedAt: null },
    include: {
      cities: {
        orderBy: { order: "asc" },
        include: {
          days: {
            orderBy: { date: "asc" },
            include: {
              activities: { orderBy: { order: "asc" } },
            },
          },
        },
      },
    },
  });

  if (!trip) {
    const err = new Error("Trip not found");
    err.status = 404;
    throw err;
  }

  return trip;
};

/**
 * Create a new trip.
 */
export const createTrip = async (userId, data) =>
  prisma.trip.create({
    data: { ...data, userId },
  });

/**
 * Update trip metadata. Ownership enforced.
 */
export const updateTrip = async (tripId, userId, data) => {
  const trip = await prisma.trip.findFirst({
    where: { id: tripId, userId, deletedAt: null },
  });

  if (!trip) {
    const err = new Error("Trip not found");
    err.status = 404;
    throw err;
  }

  return prisma.trip.update({ where: { id: tripId }, data });
};

/**
 * Soft delete a trip.
 */
export const deleteTrip = async (tripId, userId) => {
  const trip = await prisma.trip.findFirst({
    where: { id: tripId, userId, deletedAt: null },
  });

  if (!trip) {
    const err = new Error("Trip not found");
    err.status = 404;
    throw err;
  }

  return prisma.trip.update({
    where: { id: tripId },
    data: { deletedAt: new Date() },
  });
};

/**
 * Toggle public sharing — generate or clear shareToken.
 */
export const toggleShare = async (tripId, userId) => {
  const trip = await prisma.trip.findFirst({
    where: { id: tripId, userId, deletedAt: null },
  });

  if (!trip) {
    const err = new Error("Trip not found");
    err.status = 404;
    throw err;
  }

  const isPublic = !trip.isPublic;
  const shareToken = isPublic ? generateShareToken() : null;

  return prisma.trip.update({
    where: { id: tripId },
    data: { isPublic, shareToken },
    select: { id: true, isPublic: true, shareToken: true },
  });
};

/**
 * Get publicly shared trip by shareToken.
 * Returns read-only projection — no user IDs exposed.
 */
export const getPublicTrip = async (shareToken) => {
  const trip = await prisma.trip.findFirst({
    where: { shareToken, isPublic: true, deletedAt: null },
    select: {
      id: true,
      title: true,
      description: true,
      coverImage: true,
      startDate: true,
      endDate: true,
      currency: true,
      status: true,
      cities: {
        orderBy: { order: "asc" },
        select: {
          id: true,
          name: true,
          country: true,
          order: true,
          startDate: true,
          endDate: true,
          days: {
            orderBy: { date: "asc" },
            select: {
              id: true,
              date: true,
              notes: true,
              activities: {
                orderBy: { order: "asc" },
                select: {
                  id: true,
                  title: true,
                  description: true,
                  location: true,
                  startTime: true,
                  endTime: true,
                  category: true,
                  order: true,
                },
              },
            },
          },
        },
      },
    },
  });

  if (!trip) {
    const err = new Error("Trip not found or no longer shared");
    err.status = 404;
    throw err;
  }

  return trip;
};
