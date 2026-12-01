import { BrandEntity } from "@/domain/entities/brand.entity";
import { BrandStatus } from "@/domain/types/brand.types";

export interface BrandResponse {
  id: string;
  name: string;
  slug: string;
  status: BrandStatus;
  createdAt: Date;
  updatedAt: Date;
  isArchived: boolean;
  archivedAt: Date | null;
}

export class BrandPresenter {
  static toResponse(entity: BrandEntity): BrandResponse {
    return {
      id: entity.id,
      name: entity.name,
      slug: entity.slug,
      status: entity.status,
      createdAt: entity.createdAt,
      updatedAt: entity.updatedAt,
      isArchived: entity.isArchived,
      archivedAt: entity.archivedAt,
    };
  }
}
