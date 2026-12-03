import { Schema, model } from "mongoose";
import { applySlugify } from "@/common/plugin/plugin-slugify";
import { applyVirtual } from "@/common/plugin/plugin-virtual";
import { slugField } from "@/infra/db/fields/slug.field";
import { archiveFields } from "@/infra/db/fields/archive.field";
import {
  CATEGORY_STATUS,
  CategoryDocument,
} from "@/domain/types/category.types";

const CategoryDB = new Schema<CategoryDocument>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      unique: true,
      index: true,
      minlength: [3, "category name must be at least 3 characters long"],
      maxlength: [30, "category name must be at most 30 characters long"],
    },
    status: {
      type: String,
      enum: { values: CATEGORY_STATUS, message: "{VALUE} is not supported" },
      default: "inactive",
      index: true,
    },
    slug: slugField,
    ...archiveFields,
  },
  { timestamps: true },
);
applySlugify(CategoryDB, "name");
// The category's products are exposed through a `products` virtual (populated on demand).
applyVirtual({
  schema: CategoryDB,
  ref: "Product",
  foreign: "categoryId",
});
// CategorySchema.virtual("subcategories", {
//   ref: "SubCategory",
//   localField: "_id",
//   foreignField: "category",
// });
CategoryDB.index({ name: "text" });
// CategoryDB.index({ archivedAt: 1 }, { expireAfterSeconds: 90 * 24 * 60 * 60 }); // 90 days
export const categoryDB = model<CategoryDocument>("Categories", CategoryDB);
