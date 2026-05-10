// src/modules/user/user.service.js
// User business logic.

import prisma from "../../config/db.js";

/**
 * Get user by ID.
 * @param {string} userId
 */
export const getUserById = async (userId) => {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: {
      id: true,
      email: true,
      name: true,
      avatarUrl: true,
      createdAt: true,
      _count: { select: { trips: true } },
    },
  });

  if (!user) {
    const err = new Error("User not found");
    err.status = 404;
    throw err;
  }

  return user;
};

/**
 * Update user profile (name, avatarUrl).
 * @param {string} userId
 * @param {{ name?: string, avatarUrl?: string }} data
 */
export const updateUser = async (userId, data) => {
  return prisma.user.update({
    where: { id: userId },
    data,
    select: {
      id: true,
      email: true,
      name: true,
      avatarUrl: true,
      updatedAt: true,
    },
  });
};
