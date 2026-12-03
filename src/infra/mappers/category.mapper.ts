import { CategoryEntity } from "@/domain/entities/category.entity";
import {
  CategoryDocument,
  CategoryPersistenceData,
  CategoryProps,
} from "@/domain/types/category.types";

export class CategoryMapper {
  static toDomain(doc: CategoryDocument): CategoryEntity {
    const data: CategoryProps = {
      name: doc.name,
      slug: doc.slug,
      products: Array.isArray(doc.products) ? doc.products.length : 0,
      status: doc.status,
      isArchived: doc.isArchived,
      archivedAt: doc.archivedAt,
    };

    return new CategoryEntity({
      id: doc._id.toString(),
      data,
      createdAt: doc.createdAt,
      updatedAt: doc.updatedAt,
    });
  }

  static toPersistence(entity: CategoryEntity): CategoryPersistenceData {
    return {
      name: entity.name,
      status: entity.status,
      isArchived: entity.isArchived,
      archivedAt: entity.archivedAt,
    };
  }
}
