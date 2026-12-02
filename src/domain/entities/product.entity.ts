import { AggregateRoot } from "@/domain/shared/aggregate-root";
import {
  PRODUCT_TRANSITIONS,
  ProductProps,
  ProductStatus,
} from "@/domain/types/product.types";
import { Types } from "mongoose";

export class ProductEntity extends AggregateRoot<
  ProductStatus,
  typeof PRODUCT_TRANSITIONS
> {
  public name: string;
  public readonly slug: string;
  public brandId: Types.ObjectId | null;
  public categoryId: Types.ObjectId | null;
  public subcategoryId: Types.ObjectId[];
  public description: string;

  constructor(params: {
    id: string;
    data: ProductProps;
    createdAt: Date;
    updatedAt: Date;
  }) {
    super({
      id: params.id,
      status: params.data.status,
      transitions: PRODUCT_TRANSITIONS,
      createdAt: params.createdAt,
      updatedAt: params.updatedAt,
      isArchived: params.data.isArchived,
      archivedAt: params.data.archivedAt,
    });

    this.name = params.data.name;
    this.slug = params.data.slug;
    this.brandId = params.data.brandId;
    this.categoryId = params.data.categoryId;
    this.subcategoryId = params.data.subcategoryId;
    this.description = params.data.description;
  }
}
