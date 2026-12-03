import { z } from "zod/v4";
import { VARIANT_STATUS } from "@/domain/types/variant.types";

export const CoreVariant = z
  .object({
    price: z
      .number({ error: "variant price is required" })
      .min(0, { error: "price must be at least 0" }),
    finalPrice: z
      .number()
      .min(0, { error: "finalPrice must be at least 0" })
      .optional(),
    stock: z.number().min(0, { error: "stock must be at least 0" }).default(0),
    status: z
      .enum(VARIANT_STATUS, { error: "Invalid status value" })
      .default("inactive"),
  })
  // keep finalPrice mirroring price until discounts are introduced
  .transform((v) => ({ ...v, finalPrice: v.finalPrice ?? v.price }));

export type CreateVariantInput = z.infer<typeof CoreVariant>;
