import { Types } from "mongoose";

export const ACCOUNT_TYPE = ["employee", "supplier", "customer"] as const;
export type AccountType = (typeof ACCOUNT_TYPE)[number];
export const ACCOUNT_STATE = ["online", "offline"] as const;
export type AccountState = (typeof ACCOUNT_STATE)[number];
export const ACCOUNT_GENDER = ["male", "female"] as const;
export type AccountGender = (typeof ACCOUNT_GENDER)[number];

export interface AccountFields {
  username: string;
  email: string;
  password: string;
  readonly slug: string;
  portal: "internal";
}

export interface AccountProps extends AccountFields {
  // status: AccountStatus;
  isArchived: boolean;
  archivedAt: Date | null;
}

export interface AccountDocument extends AccountFields {
  readonly _id: Types.ObjectId;
  type: AccountType;
  gender: AccountGender;
  state: AccountState;
  lastLoginAt: Date | null;
  lockedUntil: Date | null;
  failedLoginAttempts: number;
  isArchived: boolean;
  archivedAt: Date | null;
  readonly createdAt: Date;
  readonly updatedAt: Date;
}

// export type AccountPersistenceData = Pick<
//   AccountDocument,
//   "name" | "status" | "isArchived" | "archivedAt"
// >;
