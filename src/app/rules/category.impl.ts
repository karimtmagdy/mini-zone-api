import { CategoryEntity } from "@/domain/entities/category.entity";
import {
  CreateCategoryInput,
  UpdateCategoryInput,
} from "@/presentation/validator/category.v";
import { PaginatedResult, QueryResult } from "@/types";

export interface CategoryImplement {
  create(input: CreateCategoryInput): Promise<CategoryEntity>;
  findById(id: string): Promise<CategoryEntity | null>;
  restore(id: string): Promise<CategoryEntity | null>;
  delete(id: string): Promise<CategoryEntity | null>;
  exists(id: string): Promise<boolean>;
  counter(id: string): Promise<boolean>;
  findByName(name: string): Promise<CategoryEntity | null>;
  update(
    id: string,
    input: UpdateCategoryInput,
  ): Promise<CategoryEntity | null>;
  archive(id: string): Promise<CategoryEntity | null>;
  list(query: Partial<QueryResult>): Promise<PaginatedResult<CategoryEntity>>;
}
