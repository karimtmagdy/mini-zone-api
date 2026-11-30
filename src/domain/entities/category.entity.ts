import { AggregateRoot } from "@/domain/shared/aggregate-root";
import {
  CATEGORY_TRANSITIONS,
  CategoryProps,
  CategoryStatus,
} from "@/domain/types/category.types";

export class CategoryEntity extends AggregateRoot<
  CategoryStatus,
  typeof CATEGORY_TRANSITIONS
> {
  public name: string;
  public readonly slug: string;
  public readonly products: number;

  constructor(params: {
    id: string;
    data: CategoryProps;
    createdAt: Date;
    updatedAt: Date;
  }) {
    super({
      id: params.id,
      status: params.data.status,
      transitions: CATEGORY_TRANSITIONS,
      createdAt: params.createdAt,
      updatedAt: params.updatedAt,
      isArchived: params.data.isArchived,
      archivedAt: params.data.archivedAt,
    });

    this.name = params.data.name;
    this.slug = params.data.slug;
    this.products = params.data.products;
  }
}
