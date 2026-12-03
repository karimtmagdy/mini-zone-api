import { ProductEntity } from "@/domain/entities/product.entity";
import { ProductStatus } from "@/domain/types/product.types";
import {
  VariantPresenter,
  VariantResponse,
} from "@/presentation/presenters/variant.presenter";

export interface ProductResponse {
  id: string;
  name: string;
  slug: string;
  brandId: string | null;
  categoryId: string | null;
  subcategoryId: string[];
  status: ProductStatus;
  createdAt: Date;
  updatedAt: Date;
  isArchived: boolean;
  archivedAt: Date | null;
  variants: VariantResponse[];
}

export class ProductPresenter {
  static toResponse(entity: ProductEntity): ProductResponse {
    return {
      id: entity.id,
      name: entity.name,
      slug: entity.slug,
      brandId: entity.brandId ? entity.brandId.toString() : null,
      categoryId: entity.categoryId ? entity.categoryId.toString() : null,
      subcategoryId: (entity.subcategoryId ?? []).map((id) => id.toString()),
      status: entity.status,
      createdAt: entity.createdAt,
      updatedAt: entity.updatedAt,
      isArchived: entity.isArchived,
      archivedAt: entity.archivedAt,
      variants: entity.variants.map((variant) =>
        VariantPresenter.toResponse(variant),
      ),
    };
  }
}
