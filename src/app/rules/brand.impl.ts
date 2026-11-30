import { BrandEntity } from "@/domain/entities/brand.entity";
import {
  CreateBrandInput,
  UpdateBrandInput,
} from "@/presentation/validator/brand.v";
import { PaginatedResult, QueryResult } from "@/types";

export interface BrandImplement {
  create(input: CreateBrandInput): Promise<BrandEntity>;
  findById(id: string): Promise<BrandEntity | null>;
  restore(id: string): Promise<BrandEntity | null>;
  delete(id: string): Promise<BrandEntity | null>;
  exists(id: string): Promise<boolean>;
  counter(id: string): Promise<boolean>;
  findByName(name: string): Promise<BrandEntity | null>;
  update(id: string, input: UpdateBrandInput): Promise<BrandEntity | null>;
  archive(id: string): Promise<BrandEntity | null>;
  list(query: Partial<QueryResult>): Promise<PaginatedResult<BrandEntity>>;
}
