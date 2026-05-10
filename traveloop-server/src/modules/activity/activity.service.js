// src/modules/activity/activity.service.js
import prisma from "../../config/db.js";

const ownershipCheck = async (dayId, userId) => {
  const day = await prisma.day.findFirst({
    where: { id: dayId, city: { trip: { userId } } },
  });
  if (!day) {
    const err = new Error("Day not found");
    err.status = 404;
    throw err;
  }
  return day;
};

export const listActivities = async (dayId, userId) => {
  await ownershipCheck(dayId, userId);
  return prisma.activity.findMany({
    where: { dayId },
    orderBy: { order: "asc" },
  });
};

export const addActivity = async (dayId, userId, data) => {
  await ownershipCheck(dayId, userId);
  const last = await prisma.activity.findFirst({
    where: { dayId },
    orderBy: { order: "desc" },
  });
  const order = data.order ?? (last ? last.order + 1 : 0);
  return prisma.activity.create({ data: { ...data, order, dayId } });
};

export const updateActivity = async (activityId, userId, data) => {
  const activity = await prisma.activity.findFirst({
    where: { id: activityId, day: { city: { trip: { userId } } } },
  });
  if (!activity) {
    const err = new Error("Activity not found");
    err.status = 404;
    throw err;
  }
  return prisma.activity.update({ where: { id: activityId }, data });
};

export const deleteActivity = async (activityId, userId) => {
  const activity = await prisma.activity.findFirst({
    where: { id: activityId, day: { city: { trip: { userId } } } },
  });
  if (!activity) {
    const err = new Error("Activity not found");
    err.status = 404;
    throw err;
  }
  return prisma.activity.delete({ where: { id: activityId } });
};

export const reorderActivities = async (activities, userId) => {
  const updates = activities.map(({ id, order }) =>
    prisma.activity.updateMany({
      where: { id, day: { city: { trip: { userId } } } },
      data: { order },
    })
  );
  return prisma.$transaction(updates);
};
