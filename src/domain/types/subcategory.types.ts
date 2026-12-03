import { Types } from "mongoose";
import { getStatus } from "@/common/generator/transitions";

export const SUBCATEGORY_TRANSITIONS = {
  active: ["inactive", "archive"],
  inactive: ["active", "archive"],
  archive: ["active"],
} as const;

export type SubcategoryStatus = keyof typeof SUBCATEGORY_TRANSITIONS;

export const SUBCATEGORY_STATUS = getStatus(SUBCATEGORY_TRANSITIONS);

export interface SubcategoryFields {
  name: string;
  readonly slug: string;
  categoryIds: Types.ObjectId[];
}

export interface SubcategoryProps extends SubcategoryFields {
  /** Number of products linked to this subcategory (derived from the `products` virtual). */
  readonly products: number;
  status: SubcategoryStatus;
  isArchived: boolean;
  archivedAt: Date | null;
}

export interface SubCategoryDocument extends SubcategoryFields {
  readonly _id: Types.ObjectId;
  /** Populated virtual — products whose `subcategoryId` points back to this subcategory. */
  products?: readonly unknown[];
  status: SubcategoryStatus;
  isArchived: boolean;
  archivedAt: Date | null;
  readonly createdAt: Date;
  readonly updatedAt: Date;
}

export type SubcategoryPersistenceData = Pick<
  SubCategoryDocument,
  "name" | "status" | "isArchived" | "archivedAt"
>;
