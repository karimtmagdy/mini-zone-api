import { SubCategoryEntity } from "@/domain/entities/subcategory.entity";
import {
  CreateSubCategoryInput,
  UpdateSubCategoryInput,
} from "@/presentation/validator/subcategory.v";
import { PaginatedResult, QueryResult } from "@/types";

export interface SubcategoryImplement {
  create(input: CreateSubCategoryInput): Promise<SubCategoryEntity>;
  findById(id: string): Promise<SubCategoryEntity | null>;
  restore(id: string): Promise<SubCategoryEntity | null>;
  delete(id: string): Promise<SubCategoryEntity | null>;
  exists(id: string): Promise<boolean>;
  findByName(name: string): Promise<SubCategoryEntity | null>;
  update(
    id: string,
    input: UpdateSubCategoryInput,
  ): Promise<SubCategoryEntity | null>;
  archive(id: string): Promise<SubCategoryEntity | null>;
  list(
    query: Partial<QueryResult>,
  ): Promise<PaginatedResult<SubCategoryEntity>>;
}
