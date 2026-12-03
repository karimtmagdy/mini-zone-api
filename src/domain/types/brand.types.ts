import { Types } from "mongoose";
import { getStatus } from "@/common/generator/transitions";

export const BRAND_TRANSITIONS = {
  active: ["inactive", "archive"],
  inactive: ["active", "archive"],
  archive: ["active"],
} as const;

export type BrandStatus = keyof typeof BRAND_TRANSITIONS;

export const BRAND_STATUS = getStatus(BRAND_TRANSITIONS);

export interface BrandFields {
  name: string;
  readonly slug: string;
}

export interface BrandProps extends BrandFields {
  /** Number of products linked to this brand (derived from the `products` virtual). */
  readonly products: number;
  status: BrandStatus;
  isArchived: boolean;
  archivedAt: Date | null;
}

export interface BrandDocument extends BrandFields {
  readonly _id: Types.ObjectId;
  /** Populated virtual — products whose `brandId` points back to this brand. */
  products?: readonly unknown[];
  status: BrandStatus;
  isArchived: boolean;
  archivedAt: Date | null;
  readonly createdAt: Date;
  readonly updatedAt: Date;
}

export type BrandPersistenceData = Pick<
  BrandDocument,
  "name" | "status" | "isArchived" | "archivedAt"
>;
