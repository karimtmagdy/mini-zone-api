import { model, Schema } from "mongoose";
import {
  ACCOUNT_TYPE,
  type AccountDocument,
  ACCOUNT_STATE,
  ACCOUNT_GENDER,
} from "@/domain/types/account.types";
import { slugField } from "@/domain/common/fields/slug.field";

const AccountDB = new Schema<AccountDocument>(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      index: true,
    },
    password: { type: String, required: true },
    type: { type: String, enum: ACCOUNT_TYPE },
    slug: slugField,
    gender: {
      type: String,
      enum: { values: ACCOUNT_GENDER, message: "{VALUE} is not supported" },
    },
    state: {
      type: String,
      enum: { values: ACCOUNT_STATE, message: "{VALUE} is not supported" },
      default: "offline",
    },
    lastLoginAt: { type: Date, default: null },
    lockedUntil: { type: Date, default: null },
    failedLoginAttempts: { type: Number, default: 0 },
  },
  { timestamps: true },
);

export const Account = model<AccountDocument>("Account", AccountDB);
