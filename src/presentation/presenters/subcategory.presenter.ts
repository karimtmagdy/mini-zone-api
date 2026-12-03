import { SubCategoryEntity } from "@/domain/entities/subcategory.entity";
import { SubcategoryStatus } from "@/domain/types/subcategory.types";

export interface SubCategoryResponse {
  id: string;
  name: string;
  slug: string;
  products: number;
  category: string[];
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
      products: entity.products,
      category: entity.category.map((c) => c.toString()),
      status: entity.status,
      createdAt: entity.createdAt,
      updatedAt: entity.updatedAt,
      isArchived: entity.isArchived,
      archivedAt: entity.archivedAt,
    };
  }
}
