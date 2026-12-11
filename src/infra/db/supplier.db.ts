import { SupplierDocument } from "@/domain/types/supplier.types";
import { model, Schema } from "mongoose";

const SupplierDb = new Schema<SupplierDocument>(
  {
    // accountId: {
    //   type: Schema.Types.ObjectId,
    //   ref: "Account",
    //   required: true,
    //   unique: true,
    //   index: true,
    // },
    // companyName: { type: String, required: true },
    // taxId: { type: String, required: true },
    // contactPerson: { type: String, default: null },
    phone: { type: String, default: null },
  },
  { timestamps: true },
);

export const Supplier = model<SupplierDocument>("Supplier", SupplierDb);
