// src/modules/user/user.routes.js
import { Router } from "express";
import protect from "../../middlewares/auth.middleware.js";
import { getProfileController, updateProfileController } from "./user.controller.js";

const router = Router();

router.use(protect); // All user routes require auth

router.get("/me", getProfileController);
router.patch("/me", updateProfileController);

export default router;
