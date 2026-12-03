import { AggregateRoot } from "@/domain/shared/aggregate-root";
import {
  SUBCATEGORY_TRANSITIONS,
  SubcategoryProps,
  SubcategoryStatus,
} from "@/domain/types/subcategory.types";
import { Types } from "mongoose";

export class SubCategoryEntity extends AggregateRoot<
  SubcategoryStatus,
  typeof SUBCATEGORY_TRANSITIONS
> {
  public name: string;
  public readonly slug: string;
  public readonly products: number;
  public readonly category: Types.ObjectId[];

  constructor(params: {
    id: string;
    data: SubcategoryProps;
    createdAt: Date;
    updatedAt: Date;
  }) {
    super({
      id: params.id,
      status: params.data.status,
      transitions: SUBCATEGORY_TRANSITIONS,
      createdAt: params.createdAt,
      updatedAt: params.updatedAt,
      isArchived: params.data.isArchived,
      archivedAt: params.data.archivedAt,
    });

    this.name = params.data.name;
    this.slug = params.data.slug;
    this.products = params.data.products;
    this.category = params.data.category;
  }
}
