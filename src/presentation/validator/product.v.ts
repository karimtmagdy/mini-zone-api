import { z } from "zod/v4";
import { PRODUCT_STATUS } from "@/domain/types/product.types";
import { SLUG } from "@/common/zod-default";
import { CoreVariant } from "@/presentation/validator/variant.v";

export const CoreProduct = z.object({
  name: z
    .string({ error: "product name is required" })
    .min(2, { error: "product name must be at least 2 characters long" })
    .max(100, {
      error: "product name must be at most 100 characters long",
    }),
  description: z.string().optional(),
  // .min(10, "Description must be at least 10 characters long")
  // .max(1000, {message: "description must be at most 1000 characters long",}),

  brandId: z.string({ error: "brand is required" }),
  categoryId: z.string(),
  subcategoryId: z.array(z.string()),
  variants: z.array(CoreVariant).default([]),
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
  //  variants: z.array(CoreVariant).min(1),
  slug: SLUG,
  isArchived: z.boolean().default(false),
  archivedAt: z.date().nullable(),
});

export const createProduct = CoreProduct.pick({
  name: true,
  description: true,
  brandId: true,
  categoryId: true,
  subcategoryId: true,
  variants: true,
  status: true,
});
export const updateProduct = CoreProduct.pick({
  name: true,
  status: true,
}).partial();

export const updateProductStatus = CoreProduct.pick({ status: true });

export type CreateProductInput = z.infer<typeof createProduct>;
export type UpdateProductInput = z.infer<typeof updateProduct>;
export type UpdateProductStatusEX = z.infer<typeof updateProductStatus>;
