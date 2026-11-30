import { Types } from "mongoose";
import { BrandFields, BrandStatus } from "@/domain/types/brand.types";

export interface BrandDocument extends BrandFields {
  readonly _id: Types.ObjectId;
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
