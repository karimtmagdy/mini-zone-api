import { AggregateRoot } from "@/domain/shared/aggregate-root";
import {
  VARIANT_TRANSITIONS,
  VariantProps,
  VariantStatus,
} from "@/domain/types/variant.types";

export class VariantEntity extends AggregateRoot<
  VariantStatus,
  typeof VARIANT_TRANSITIONS
> {
  public finalPrice: number;
  public price: number;
  public stock: number;

  constructor(params: {
    id: string;
    data: VariantProps;
    createdAt: Date;
    updatedAt: Date;
  }) {
    super({
      id: params.id,
      status: params.data.status,
      transitions: VARIANT_TRANSITIONS,
      createdAt: params.createdAt,
      updatedAt: params.updatedAt,
    });

    this.finalPrice = params.data.finalPrice;
    this.price = params.data.price;
    this.stock = params.data.stock;
  }
}
