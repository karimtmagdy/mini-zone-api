import { CategoryEntity } from "@/domain/entities/category.entity";
import { CategoryStatus } from "@/domain/types/category.types";

export interface CategoryResponse {
  id: string;
  name: string;
  slug: string;
  products: number;
  status: CategoryStatus;
  createdAt: Date;
  updatedAt: Date;
  isArchived: boolean;
  archivedAt: Date | null;
}

export class CategoryPresenter {
  static toResponse(entity: CategoryEntity): CategoryResponse {
    return {
      id: entity.id,
      name: entity.name,
      slug: entity.slug,
      products: entity.products,
      status: entity.status,
      createdAt: entity.createdAt,
      updatedAt: entity.updatedAt,
      isArchived: entity.isArchived,
      archivedAt: entity.archivedAt,
    };
  }
}
