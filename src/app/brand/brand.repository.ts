import { BrandEntity } from "@/domain/entities/brand.entity";
import { BrandStatus } from "@/domain/types/brand.types";
import { PaginatedResult, QueryResult } from "@/types";

export interface CreateBrandInput {
  name: string;
  status?: BrandStatus;
}

export interface UpdateBrandInput {
  name?: string;
  status?: BrandStatus;
}

export interface BrandRepository {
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
