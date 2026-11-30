import { z } from "zod/v4";
import { CATEGORY_STATUS } from "@/domain/types/category.types";
import { SLUG } from "@/common/zod-default";

export const CoreCategory = z.object({
  name: z
    .string({ error: "category name is required" })
    .trim()
    .min(3, { error: "category name must be at least 3 characters long" })
    .max(30, { error: "category name must be at most 30 characters long" }),
  status: z
    .enum(CATEGORY_STATUS, { error: "Invalid status value" })
    .default("inactive"),
  slug: SLUG,
  products: z.number().int().nonnegative(),
  isArchived: z.boolean().default(false),
  archivedAt: z.date().nullable(),
});

export const createCategory = CoreCategory.pick({
  name: true,
  status: true,
}).partial({ status: true });

export const updateCategory = CoreCategory.pick({
  name: true,
  status: true,
}).partial();

export const updateCategoryStatus = CoreCategory.pick({ status: true });

/**
 * The zod schemas above are the single source of truth for the payload shapes.
 * These are the parsed (post-validation) types passed from the HTTP layer to
 * the use case / repository.
 */
export type CreateCategoryInput = z.output<typeof createCategory>;
export type UpdateCategoryInput = z.output<typeof updateCategory>;
export type UpdateCategoryStatusEX = z.infer<typeof updateCategoryStatus>;
