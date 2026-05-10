// src/modules/itinerary/itinerary.service.js
// City management business logic.
// When a city is created, Day records are auto-generated for each date in the range.

import prisma from "../../config/db.js";
import { eachDayOfInterval } from "../../utils/dateUtils.js";

/** Add a city to a trip and auto-generate Day rows. */
export const addCity = async (tripId, userId, data) => {
  // Ownership check
  const trip = await prisma.trip.findFirst({ where: { id: tripId, userId, deletedAt: null } });
  if (!trip) {
    const err = new Error("Trip not found");
    err.status = 404;
    throw err;
  }

  // Determine next order index
  const lastCity = await prisma.city.findFirst({
    where: { tripId },
    orderBy: { order: "desc" },
  });
  const order = data.order ?? (lastCity ? lastCity.order + 1 : 0);

  const days = eachDayOfInterval(data.startDate, data.endDate).map((date) => ({ date }));

  return prisma.city.create({
    data: {
      ...data,
      order,
      tripId,
      days: { create: days },
    },
    include: { days: { orderBy: { date: "asc" } } },
  });
};

/** Update city metadata (name, country, dates, order). */
export const updateCity = async (cityId, userId, data) => {
  const city = await prisma.city.findFirst({
    where: { id: cityId, trip: { userId } },
  });
  if (!city) {
    const err = new Error("City not found");
    err.status = 404;
    throw err;
  }
  return prisma.city.update({ where: { id: cityId }, data });
};

/** Remove a city (cascades to days + activities via Prisma schema). */
export const deleteCity = async (cityId, userId) => {
  const city = await prisma.city.findFirst({
    where: { id: cityId, trip: { userId } },
  });
  if (!city) {
    const err = new Error("City not found");
    err.status = 404;
    throw err;
  }
  return prisma.city.delete({ where: { id: cityId } });
};

/** Bulk-update order for multiple cities. */
export const reorderCities = async (cities, userId) => {
  const updates = cities.map(({ id, order }) =>
    prisma.city.updateMany({
      where: { id, trip: { userId } },
      data: { order },
    })
  );
  return prisma.$transaction(updates);
};
