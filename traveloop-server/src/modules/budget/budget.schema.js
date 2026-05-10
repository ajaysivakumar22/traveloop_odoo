// src/modules/budget/budget.schema.js
import { z } from "zod";

const BudgetCategoryEnum = z.enum([
  "FLIGHTS", "ACCOMMODATION", "FOOD", "TRANSPORT", "ACTIVITIES", "SHOPPING", "MISC",
]);

export const addBudgetItemSchema = z.object({
  label: z.string().trim().min(1, "Label is required").max(200),
  amount: z.number().nonnegative("Amount must be positive"),
  category: BudgetCategoryEnum.default("MISC"),
  date: z.coerce.date().optional(),
  notes: z.string().trim().max(500).optional(),
});

export const updateBudgetItemSchema = addBudgetItemSchema.partial();
