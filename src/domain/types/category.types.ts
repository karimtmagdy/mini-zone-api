import { Types } from "mongoose";
import { getStatus } from "@/common/generator/transitions";

export const CATEGORY_TRANSITIONS = {
  active: ["inactive", "archive"],
  inactive: ["active", "archive"],
  archive: ["active"],
} as const;
export type CategoryStatus = keyof typeof CATEGORY_TRANSITIONS;

export const CATEGORY_STATUS = getStatus(CATEGORY_TRANSITIONS);
// const CATEGORY_STATUS=Object.keys(CATEGORY_TRANSITIONS)as CategoryStatus[];

export interface CategoryFields {
  name: string;
  readonly slug: string;
  readonly products: number;
}

export interface CategoryProps extends CategoryFields {
  status: CategoryStatus;
  isArchived: boolean;
  archivedAt: Date | null;
}

export interface CategoryDocument extends CategoryFields {
  readonly _id: Types.ObjectId;
  status: CategoryStatus;
  isArchived: boolean;
  archivedAt: Date | null;
  readonly createdAt: Date;
  readonly updatedAt: Date;
}

export type CategoryPersistenceData = Pick<
  CategoryDocument,
  "name" | "status" | "isArchived" | "archivedAt"
>;
