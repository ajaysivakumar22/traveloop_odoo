// src/modules/activity/activity.schema.js
import { z } from "zod";

const ActivityCategoryEnum = z.enum([
  "TRANSPORT", "ACCOMMODATION", "FOOD", "SIGHTSEEING", "ADVENTURE", "SHOPPING", "OTHER",
]);

export const addActivitySchema = z.object({
  title: z.string().trim().min(1, "Title is required").max(200),
  description: z.string().trim().max(1000).optional(),
  location: z.string().trim().max(200).optional(),
  startTime: z.string().regex(/^\d{2}:\d{2}$/, "Use HH:MM format").optional(),
  endTime: z.string().regex(/^\d{2}:\d{2}$/, "Use HH:MM format").optional(),
  cost: z.number().nonnegative().optional(),
  category: ActivityCategoryEnum.default("OTHER"),
  order: z.number().int().nonnegative().optional(),
});

export const updateActivitySchema = addActivitySchema.partial();

export const reorderActivitiesSchema = z.object({
  activities: z.array(z.object({ id: z.string(), order: z.number().int() })),
});
