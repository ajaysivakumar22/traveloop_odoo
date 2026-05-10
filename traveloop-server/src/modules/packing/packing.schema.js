// src/modules/packing/packing.schema.js
import { z } from "zod";

const PackingCategoryEnum = z.enum([
  "CLOTHING", "TOILETRIES", "ELECTRONICS", "DOCUMENTS", "HEALTH", "MISC",
]);

export const addPackingItemSchema = z.object({
  label: z.string().trim().min(1, "Label is required").max(200),
  category: PackingCategoryEnum.default("MISC"),
  isPacked: z.boolean().default(false),
  order: z.number().int().nonnegative().optional(),
});

export const updatePackingItemSchema = addPackingItemSchema.partial();

export const reorderPackingSchema = z.object({
  items: z.array(z.object({ id: z.string(), order: z.number().int() })),
});
