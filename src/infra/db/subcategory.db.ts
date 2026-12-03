import { Schema, Types, model } from "mongoose";
import { applySlugify } from "@/common/plugin/plugin-slugify";
import { applyVirtual } from "@/common/plugin/plugin-virtual";
import { slugField } from "@/infra/db/fields/slug.field";
import { archiveFields } from "@/infra/db/fields/archive.field";
import {
  SUBCATEGORY_STATUS,
  SubCategoryDocument,
} from "@/domain/types/subcategory.types";

const SubcategoryDB = new Schema<SubCategoryDocument>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      unique: true,
      index: true,
      minlength: [2, "name must be at least 2 characters long"],
      maxlength: [32, "name must be at most 32 characters long"],
    },
    status: {
      type: String,
      enum: { values: SUBCATEGORY_STATUS, message: "{VALUE} is not supported" },
      default: "inactive",
      index: true,
    },
    categoryIds: [
      { type: Types.ObjectId, ref: "Category", required: true, index: true },
    ],
    slug: slugField,
    ...archiveFields,
  },
  { timestamps: true },
);
applySlugify(SubcategoryDB, "name");
// The subcategory's products are exposed through a `products` virtual (populated on demand).
applyVirtual({
  schema: SubcategoryDB,
  ref: "Product",
  foreign: "subcategoryId",
});
SubcategoryDB.index({ name: "text" });
// SubcategoryDB.index({ archivedAt: 1 }, { expireAfterSeconds: 90 * 24 * 60 * 60 }); // 90 days
export const subcategoryDB = model<SubCategoryDocument>(
  "Subcategories",
  SubcategoryDB,
);
