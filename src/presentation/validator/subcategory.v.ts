import { z } from "zod/v4";
import { SLUG } from "@/common/zod-default";
import { SUBCATEGORY_STATUS } from "@/domain/types/subcategory.types";

export const CoreSubCategory = z.object({
  name: z
    .string({ error: "sub category name is required" })
    .trim()
    .min(2, { error: "sub category name must be at least 2 characters long" })
    .max(32, { error: "sub category name must be at most 32 characters long" }),
  status: z
    .enum(SUBCATEGORY_STATUS, { error: "Invalid status value" })
    .default("inactive"),
  slug: SLUG,
  category: z.array(z.string()).min(1, "at least one category is required"),
  products: z.number().int().nonnegative(),
  isArchived: z.boolean().default(false),
  archivedAt: z.date().nullable(),
});

export const createSubCategory = CoreSubCategory.pick({
  name: true,
  status: true,
  category: true,
}).partial({ status: true });

export const updateSubCategory = CoreSubCategory.pick({
  name: true,
  status: true,
  category: true,
}).partial();

export const updateSubCategoryStatus = CoreSubCategory.pick({ status: true });

export type CreateSubCategoryInput = z.output<typeof createSubCategory>;
export type UpdateSubCategoryInput = z.output<typeof updateSubCategory>;
export type UpdateSubCategoryStatusEX = z.infer<typeof updateSubCategoryStatus>;
