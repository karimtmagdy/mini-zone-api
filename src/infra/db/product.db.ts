import { Schema, model } from "mongoose";
import { slugField } from "./fields/slug.field";
import { archiveFields } from "@/infra/db/fields/archive.field";
import { PRODUCT_STATUS, ProductDocument } from "@/domain/types/product.types";
import { applySlugify } from "@/common/plugin/plugin-slugify";

const ProductDB = new Schema<ProductDocument>(
  {
    name: {
      type: String,
      required: [true, "name is required"],
      trim: true,
      unique: true,
      index: true,
      minlength: [2, "name must be at least 2 characters long"],
      maxlength: [100, "name must be at most 100 characters long"],
    },
    slug: slugField,
    brandId: {
      type: Schema.Types.ObjectId,
      ref: "Brands",
      index: true,
      default: null,
    },
    // attributes: { type: [keyValueSchema], default: [] },
    // variants: { type: [VariantDB], default: [] },
    ...archiveFields,
    status: {
      type: String,
      enum: { values: PRODUCT_STATUS, message: "{VALUE} is not supported" },
      default: "inactive",
      index: true,
    },
  },
  { timestamps: true },
);
applySlugify(ProductDB, "name");

export const productDB = model<ProductDocument>("Product", ProductDB);
