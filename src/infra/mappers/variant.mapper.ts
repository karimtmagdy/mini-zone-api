import { VariantEntity } from "@/domain/entities/variant.entity";
import {
  VariantDocument,
  VariantPersistenceData,
  VariantProps,
} from "@/domain/types/variant.types";

export class VariantMapper {
  static toDomain(doc: VariantDocument): VariantEntity {
    const data: VariantProps = {
      finalPrice: doc.finalPrice,
      price: doc.price,
      stock: doc.stock,
      status: doc.status,
    };

    return new VariantEntity({
      id: doc._id.toString(),
      data,
      createdAt: doc.createdAt,
      updatedAt: doc.updatedAt,
    });
  }

  static toPersistence(entity: VariantEntity): VariantPersistenceData {
    return {
      finalPrice: entity.finalPrice,
      price: entity.price,
      stock: entity.stock,
      status: entity.status,
    };
  }
}
