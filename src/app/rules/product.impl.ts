import { ProductEntity } from "@/domain/entities/product.entity";
import {
  CreateProductInput,
  UpdateProductInput,
} from "@/presentation/validator/product.v";
import { PaginatedResult, QueryResult } from "@/types";

export interface ProductImplement {
  create(input: CreateProductInput): Promise<ProductEntity>;
  findById(id: string): Promise<ProductEntity | null>;
  restore(id: string): Promise<ProductEntity | null>;
  delete(id: string): Promise<ProductEntity | null>;
  exists(id: string): Promise<boolean>;
  findByName(name: string): Promise<ProductEntity | null>;
  // findByNameOrSlug(nameSlug: string): Promise<ProductEntity | null>;
  update(id: string, input: UpdateProductInput): Promise<ProductEntity | null>;
  archive(id: string): Promise<ProductEntity | null>;
  list(query: Partial<QueryResult>): Promise<PaginatedResult<ProductEntity>>;
}
// findBySku(sku: string): Promise<Entity | null>;
// findByVariant(variantId: string): Promise<Entity | null>;

// findByBrand(brandId: string): Promise<Entity[] | null>;
// findByCategory(categoryId: string): Promise<Entity[] | null>;
// findBySubcategory(subcategoryId: string): Promise<Entity[] | null>;

// findRelated(id: string): Promise<Entity[]>;
// findTopRated(): Promise<Entity[]>;
// findLatest(): Promise<Entity[]>;

// findMany(params: Param): Promise<{ items: Entity[]; total: number }>;
// deleteMany(ids: string[]): Promise<number>;
// archiveMany(ids: string[]): Promise<number>;
// updateMany(ids: string[], item: Entity): Promise<number>;
// findTopTen(): Promise<Entity[]>;
// findLowStock(): Promise<Entity[]>;
// findHighStock(): Promise<Entity[]>;
// findOutOfStock(): Promise<Entity[]>;
// updateStock(id: string, stock: number): Promise<Entity | null>;
// type PEntityArr = Promise<ProductEntity[] | null>;
// type EntityOrNull = Promise<Entity | null>;
// type EntityOrArrNull = Promise<Entity[] | null>;
// type Param = { page: number; limit: number; search?: string };
