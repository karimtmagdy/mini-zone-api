import { SubCategoryEntity } from "@/domain/entities/subcategory.entity";
import {
  SubCategoryDocument,
  SubcategoryPersistenceData,
  SubcategoryProps,
} from "@/domain/types/subcategory.types";

export class CategoryMapper {
  static toDomain(doc: SubCategoryDocument): SubCategoryEntity {
    const data: SubcategoryProps = {
      name: doc.name,
      slug: doc.slug,
      categoryIds: doc.categoryIds,
      products: Array.isArray(doc.products) ? doc.products.length : 0,
      status: doc.status,
      isArchived: doc.isArchived,
      archivedAt: doc.archivedAt,
    };

    return new SubCategoryEntity({
      id: doc._id.toString(),
      data,
      createdAt: doc.createdAt,
      updatedAt: doc.updatedAt,
    });
  }

  static toPersistence(entity: SubCategoryEntity): SubcategoryPersistenceData {
    return {
      name: entity.name,
      status: entity.status,
      isArchived: entity.isArchived,
      archivedAt: entity.archivedAt,
    };
  }
}
