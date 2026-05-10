// src/modules/trip/trip.schema.js
import { z } from "zod";

export const createTripSchema = z.object({
  title: z.string().trim().min(1, "Title is required").max(200),
  description: z.string().trim().max(1000).optional(),
  coverImage: z.string().url().optional(),
  startDate: z.coerce.date(),
  endDate: z.coerce.date(),
  currency: z.string().length(3).default("USD"),
  totalBudget: z.number().positive().optional(),
});

export const updateTripSchema = createTripSchema.partial();
