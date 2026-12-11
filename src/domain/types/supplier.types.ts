import { Types } from "mongoose";

export const SUPPLIER_TYPE = ["individual", "company"] as const;
export type SupplierType = (typeof SUPPLIER_TYPE)[number];

export interface SupplierFields {
  // username: string;
  // accountId: string;
  supplierType: SupplierType;

  // address?: string;
  email: string;
  phone: string;
  readonly slug: string;
}

export interface SupplierProps extends SupplierFields {
  isArchived: boolean;
  archivedAt: Date | null;
}

export interface SupplierDocument extends SupplierFields {
  readonly _id: Types.ObjectId;
  // accountId: Types.ObjectId;
  readonly createdAt: Date;
  readonly updatedAt: Date;
}

// export type AccountPersistenceData = Pick<
//   AccountDocument,
//   "name" | "status" | "isArchived" | "archivedAt"
// >;
