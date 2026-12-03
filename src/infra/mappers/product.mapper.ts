import { ProductEntity } from "@/domain/entities/product.entity";
import {
  ProductDocument,
  ProductPersistenceData,
  ProductProps,
} from "@/domain/types/product.types";
import { VariantMapper } from "@/infra/mappers/variant.mapper";

export class ProductMapper {
  static toDomain(doc: ProductDocument): ProductEntity {
    const data: ProductProps = {
      name: doc.name,
      slug: doc.slug,
      status: doc.status,
      isArchived: doc.isArchived,
      archivedAt: doc.archivedAt,
      brandId: doc.brandId,
      categoryId: doc.categoryId,
      subcategoryId: doc.subcategoryId,
      description: doc.description,
    };

    return new ProductEntity({
      id: doc._id.toString(),
      data,
      variants: (doc.variants ?? []).map((variant) =>
        VariantMapper.toDomain(variant),
      ),
      createdAt: doc.createdAt,
      updatedAt: doc.updatedAt,
    });
  }

  static toPersistence(entity: ProductEntity): ProductPersistenceData {
    return {
      name: entity.name,
      status: entity.status,
      isArchived: entity.isArchived,
      archivedAt: entity.archivedAt,
    };
  }
}
