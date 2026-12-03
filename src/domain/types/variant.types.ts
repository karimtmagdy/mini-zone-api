import { Types } from "mongoose";
import { getStatus } from "@/common/generator/transitions";

export const VARIANT_TRANSITIONS = {
  active: ["inactive"],
  inactive: ["active"],
} as const;

export type VariantStatus = keyof typeof VARIANT_TRANSITIONS;

export const VARIANT_STATUS = getStatus(VARIANT_TRANSITIONS);

export interface VariantFields {
  finalPrice: number;
  price: number;
  stock: number;
  // colors: IColor[];
  // highlights: string[];
  // specification: ISpecGroup[];
}

export interface VariantProps extends VariantFields {
  status: VariantStatus;
}

export interface VariantDocument extends VariantFields {
  readonly _id: Types.ObjectId;
  status: VariantStatus;
  readonly createdAt: Date;
  readonly updatedAt: Date;
}

export type VariantPersistenceData = Pick<
  VariantDocument,
  "finalPrice" | "price" | "stock" | "status"
>;
