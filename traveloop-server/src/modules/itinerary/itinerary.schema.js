// src/modules/itinerary/itinerary.schema.js
import { z } from "zod";

export const addCitySchema = z.object({
  name: z.string().trim().min(1),
  country: z.string().trim().min(1),
  startDate: z.coerce.date(),
  endDate: z.coerce.date(),
  order: z.number().int().nonnegative().optional(),
});

export const updateCitySchema = addCitySchema.partial();

export const reorderCitiesSchema = z.object({
  // Array of { id, order } pairs
  cities: z.array(z.object({ id: z.string(), order: z.number().int() })),
});
