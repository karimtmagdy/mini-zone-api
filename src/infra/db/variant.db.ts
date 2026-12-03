import { Schema, model } from "mongoose";
import { VARIANT_STATUS, VariantDocument } from "@/domain/types/variant.types";

// const ColorDB = new Schema<IColor>(
//   {
//     name: { type: String, trim: true, lowercase: true, required: true },
//     hex: { type: String, trim: true, default: null },
//   },
//   { _id: false },
// );

// const SpecItemDB = new Schema<ISpecItem>(
//   {
//     name: { type: String, trim: true, required: true },
//     values: { type: [String], default: [] },
//   },
//   { _id: false },
// );

// const SpecGroupDB = new Schema<ISpecGroup>(
//   {
//     group: { type: String, trim: true, lowercase: true, required: true },
//     items: { type: [SpecItemDB], default: [] },
//   },
//   { _id: false },
// );

/** Embedded sub-schema: variants live inside the Product document. */
export const VariantDB = new Schema<VariantDocument>(
  {
    // costPrice: { type: Number, default: 0, min: 0 },
    price: {
      type: Number,
      required: [true, "price is required"],
      min: [0, "price must be at least 0"],
    },
    finalPrice: { type: Number, default: 0, min: 0 },
    stock: { type: Number, default: 0, min: 0 },
    // colors: { type: [ColorDB], default: [] },
    // highlights: { type: [String], default: [] },
    // specification: { type: [SpecGroupDB], default: [] },
    status: {
      type: String,
      enum: { values: VARIANT_STATUS, message: "{VALUE} is not supported" },
      default: "inactive",
      index: true,
    },
  },
  { timestamps: true },
);

export const variantDB = model<VariantDocument>("Variant", VariantDB);