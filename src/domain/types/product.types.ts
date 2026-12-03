import { Types } from "mongoose";
import { getStatus } from "@/common/generator/transitions";
import { VariantDocument } from "@/domain/types/variant.types";

export const PRODUCT_TRANSITIONS = {
  active: ["inactive", "archive"],
  inactive: ["active", "archive"],
  archive: ["active"],
} as const;

export type ProductStatus = keyof typeof PRODUCT_TRANSITIONS;

export const PRODUCT_STATUS = getStatus(PRODUCT_TRANSITIONS);

export interface ProductFields {
  name: string;
  readonly slug: string;
  brandId: Types.ObjectId | null;
  categoryId: Types.ObjectId | null;
  subcategoryId: Types.ObjectId[];
  description: string;
  // attributes: IKeyValue[];
}

export interface ProductProps extends ProductFields {
  status: ProductStatus;
  isArchived: boolean;
  archivedAt: Date | null;
}

export interface ProductDocument extends ProductFields {
  readonly _id: Types.ObjectId;
  status: ProductStatus;
  isArchived: boolean;
  archivedAt: Date | null;
  variants: VariantDocument[];
  readonly createdAt: Date;
  readonly updatedAt: Date;
}

export type ProductPersistenceData = Pick<
  ProductDocument,
  "name" | "status" | "isArchived" | "archivedAt"
>;
