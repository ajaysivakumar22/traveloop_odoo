// src/modules/user/user.controller.js
import asyncHandler from "../../utils/asyncHandler.js";
import { sendSuccess } from "../../utils/apiResponse.js";
import { getUserById, updateUser } from "./user.service.js";

/**
 * GET /users/me (alias — delegates to auth/me in practice)
 */
export const getProfileController = asyncHandler(async (req, res) => {
  const user = await getUserById(req.user.id);
  sendSuccess(res, { user }, "Profile retrieved");
});

/**
 * PATCH /users/me
 */
export const updateProfileController = asyncHandler(async (req, res) => {
  const user = await updateUser(req.user.id, req.body);
  sendSuccess(res, { user }, "Profile updated");
});
