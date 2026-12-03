import { SubCategoryEntity } from "@/domain/entities/subcategory.entity";
import { SubcategoryStatus } from "@/domain/types/subcategory.types";

export interface SubCategoryResponse {
  id: string;
  name: string;
  slug: string;
  categoryIds: string[];
  products: number;
  status: SubcategoryStatus;
  createdAt: Date;
  updatedAt: Date;
  isArchived: boolean;
  archivedAt: Date | null;
}

export class CategoryPresenter {
  static toResponse(entity: SubCategoryEntity): SubCategoryResponse {
    return {
      id: entity.id,
      name: entity.name,
      slug: entity.slug,
      categoryIds: entity.categoryIds.map((c) => c.toString()),
      products: entity.products,
      status: entity.status,
      createdAt: entity.createdAt,
      updatedAt: entity.updatedAt,
      isArchived: entity.isArchived,
      archivedAt: entity.archivedAt,
    };
  }
}
