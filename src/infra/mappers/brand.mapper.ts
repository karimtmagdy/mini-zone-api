import { BrandEntity } from "@/domain/entities/brand.entity";
import {
  BrandDocument,
  BrandPersistenceData,
  BrandProps,
} from "@/domain/types/brand.types";

export class BrandMapper {
  static toDomain(doc: BrandDocument): BrandEntity {
    const data: BrandProps = {
      name: doc.name,
      slug: doc.slug,
      products: Array.isArray(doc.products) ? doc.products.length : 0,
      status: doc.status,
      isArchived: doc.isArchived,
      archivedAt: doc.archivedAt,
    };

    return new BrandEntity({
      id: doc._id.toString(),
      data,
      createdAt: doc.createdAt,
      updatedAt: doc.updatedAt,
    });
  }

  static toPersistence(entity: BrandEntity): BrandPersistenceData {
    return {
      name: entity.name,
      status: entity.status,
      isArchived: entity.isArchived,
      archivedAt: entity.archivedAt,
    };
  }
}
