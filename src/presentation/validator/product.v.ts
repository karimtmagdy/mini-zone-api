import { PRODUCT_STATUS } from "@/app/atom/products.db";
import { SLUG } from "@/common/zod-default";
import { z } from "zod/v4";

export const CoreProduct = z.object({
  name: z
    .string({ error: "product name is required" })
    .min(3, { error: "product name must be at least 3 characters long" })
    .max(100, {
      error: "product name must be at most 100 characters long",
    }),
  description: z.string(),
  // .min(10, "Description must be at least 10 characters long")
  brandId: z.string({ error: "brand is required" }),
  categoryId: z.string(),
  subcategoryId: z.array(z.string()),
  status: z
    .enum(PRODUCT_STATUS, { error: "Invalid status value" })
    .default("inactive"),
  // price: z.number().positive("Price must be positive"),
  // stock: z.number().nonnegative("Stock must be non-negative"),
  // category: z.enum(["electronics", "clothing", "books", "home", "other"]),
  // tags: z.array(z.string()).optional(),
  // images: z.array(z.string()).optional(),
  // attributes: z
  //   .array(z.object({ key: z.string(), value: z.string() }))
  //   .optional(),
  // metadata: z.record(z.string(), z.any()).optional(),

  slug: SLUG,
  isArchived: z.boolean().default(false),
  archivedAt: z.date().nullable(),
});

export const createProduct = CoreProduct.omit({});
export const updateProduct = CoreProduct.pick({
  name: true,
  status: true,
}).partial();

export const updateProductStatus = CoreProduct.pick({ status: true });

export type CreateProductInput = z.infer<typeof createProduct>;
export type UpdateProductInput = z.infer<typeof updateProduct>;
export type UpdateProductStatusEX = z.infer<typeof updateProductStatus>;
