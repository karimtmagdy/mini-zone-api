import { HydratedDocument, Query, Schema } from "mongoose";
import slugify from "slugify";

const buildSlug = (input: string): string => {
  let slug = slugify(input, { lower: true, strict: true });
  if (!slug && input) {
    slug = input
      .trim()
      .toLowerCase()
      .replace(/[\s\W_]+/g, "-");
  }
  return slug;
};

export function applySlugify<T extends { slug?: string }>(
  schema: Schema<T>,
  field: keyof T,
): void {
  // Hook for .save() and .create()
  schema.pre("save", async function (this: HydratedDocument<T>) {
    if (this.isModified(field as string) || !this.slug) {
      if (this[field]) {
        this.slug = buildSlug(String(this[field]));
      }
    }
  });

  // Hook for .findOneAndUpdate(), .updateOne(), etc.
  schema.pre(
    ["findOneAndUpdate", "updateOne", "updateMany"],
    function (this: Query<T, T>) {
      const update = this.getUpdate() as Record<string, any> | null;
      if (!update) return;
      const fieldKey = field as string;
      if (update[fieldKey]) {
        update.slug = buildSlug(String(update[fieldKey]));
      } else if (update.$set && update.$set[fieldKey]) {
        update.$set.slug = buildSlug(String(update.$set[fieldKey]));
      }
    },
  );
}
