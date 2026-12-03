import { VariantEntity } from "@/domain/entities/variant.entity";
import { VariantStatus } from "@/domain/types/variant.types";

export interface VariantResponse {
  id: string;
  finalPrice: number;
  price: number;
  stock: number;
  status: VariantStatus;
  createdAt: Date;
  updatedAt: Date;
}

export class VariantPresenter {
  static toResponse(entity: VariantEntity): VariantResponse {
    return {
      id: entity.id,
      finalPrice: entity.finalPrice,
      price: entity.price,
      stock: entity.stock,
      status: entity.status,
      createdAt: entity.createdAt,
      updatedAt: entity.updatedAt,
    };
  }
}
