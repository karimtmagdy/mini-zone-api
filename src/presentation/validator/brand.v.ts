import { z } from "zod/v4";
import { BRAND_STATUS } from "@/domain/types/brand.types";
import { SLUG } from "@/common/zod-default";

export const CoreBrand = z.object({
  name: z
    .string({ error: "brand name is required" })
    .trim()
    .min(2, { error: "brand name must be at least 2 characters long" })
    .max(30, { error: "brand name must be at most 30 characters long" }),
  status: z
    .enum(BRAND_STATUS, { error: "Invalid status value" })
    .default("inactive"),
  slug: SLUG,
  products: z.number().int().nonnegative(),
  isArchived: z.boolean().default(false),
  archivedAt: z.date().nullable(),
});

export const createBrand = CoreBrand.pick({
  name: true,
  status: true,
}).partial({ status: true });

export const updateBrand = CoreBrand.pick({
  name: true,
  status: true,
}).partial();

export const updateBrandStatus = CoreBrand.pick({ status: true });

export type CreateBrandInput = z.infer<typeof createBrand>;
export type UpdateBrandInput = z.infer<typeof updateBrand>;
export type UpdateBrandStatusEX = z.infer<typeof updateBrandStatus>;
