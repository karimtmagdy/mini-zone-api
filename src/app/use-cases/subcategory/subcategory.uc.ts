import { AppError, ErrorCode } from "@/common/api/api-error";
import { UseCase } from "@/common/use-case";
import { SubCategoryEntity } from "@/domain/entities/subcategory.entity";
import { SubcategoryImplement } from "@/app/rules/subcategory.impl";
import {
  CreateSubCategoryInput,
  UpdateSubCategoryInput,
  UpdateSubCategoryStatusEX,
} from "@/presentation/validator/subcategory.v";
import { PaginatedResult, QueryResult } from "@/types";

export class CreateSubCategoryUC extends UseCase<
  CreateSubCategoryInput,
  SubCategoryEntity
> {
  constructor(private readonly repo: SubcategoryImplement) {
    super();
  }

  async execute(input: CreateSubCategoryInput): Promise<SubCategoryEntity> {
    const existing = await this.repo.findByName(input.name);
    if (existing) {
      throw new AppError(
        `sub category with name "${input.name}" already exists`,
        409,
        ErrorCode.CONFLICT,
      );
    }
    return this.repo.create(input);
  }
}

export class GetSubCategoryByIdUC extends UseCase<string, SubCategoryEntity> {
  constructor(private readonly repo: SubcategoryImplement) {
    super();
  }

  async execute(id: string): Promise<SubCategoryEntity> {
    const entity = await this.repo.findById(id);
    if (!entity) {
      throw new AppError("sub category not found", 404, ErrorCode.NOT_FOUND);
    }
    return entity;
  }
}

export class UpdateSubCategoryUC extends UseCase<
  { id: string; data: UpdateSubCategoryInput },
  SubCategoryEntity
> {
  constructor(private readonly repo: SubcategoryImplement) {
    super();
  }

  async execute(input: {
    id: string;
    data: UpdateSubCategoryInput;
  }): Promise<SubCategoryEntity> {
    const exists = await this.repo.exists(input.id);
    if (!exists) {
      throw new AppError("sub category not found", 404, ErrorCode.NOT_FOUND);
    }
    if (input.data.name !== undefined) {
      const dup = await this.repo.findByName(input.data.name);
      if (dup && dup.id !== input.id) {
        throw new AppError(
          `sub category with name "${input.data.name}" already exists`,
          409,
          ErrorCode.CONFLICT,
        );
      }
    }
    const updated = await this.repo.update(input.id, input.data);
    if (!updated) {
      throw new AppError(
        "sub category update failed",
        400,
        ErrorCode.BAD_REQUEST,
      );
    }
    return updated;
  }
}

export class DeleteSubCategoryUC extends UseCase<string, SubCategoryEntity> {
  constructor(private readonly repo: SubcategoryImplement) {
    super();
  }

  async execute(id: string): Promise<SubCategoryEntity> {
    const entity = await this.repo.delete(id);
    if (!entity) {
      throw new AppError("sub category not found", 404, ErrorCode.NOT_FOUND);
    }
    return entity;
  }
}

export class ArchiveSubCategoryUC extends UseCase<string, SubCategoryEntity> {
  constructor(private readonly repo: SubcategoryImplement) {
    super();
  }

  async execute(id: string): Promise<SubCategoryEntity> {
    const existing = await this.repo.findById(id);
    if (!existing) {
      throw new AppError("sub category not found", 404, ErrorCode.NOT_FOUND);
    }
    if (existing.isArchived) {
      throw new AppError(
        "sub category already archived",
        409,
        ErrorCode.CONFLICT,
      );
    }
    const entity = await this.repo.archive(id);
    if (!entity) {
      throw new AppError("sub category not found", 404, ErrorCode.NOT_FOUND);
    }
    return entity;
  }
}

export class RestoreSubCategoryUC extends UseCase<string, SubCategoryEntity> {
  constructor(private readonly repo: SubcategoryImplement) {
    super();
  }

  async execute(id: string): Promise<SubCategoryEntity> {
    const existing = await this.repo.findById(id);
    if (!existing) {
      throw new AppError("sub category not found", 404, ErrorCode.NOT_FOUND);
    }
    if (!existing.isArchived) {
      throw new AppError(
        "sub category already restored",
        409,
        ErrorCode.CONFLICT,
      );
    }
    const entity = await this.repo.restore(id);
    if (!entity) {
      throw new AppError("sub category not found", 404, ErrorCode.NOT_FOUND);
    }
    return entity;
  }
}

export class UpdateSubCategoryStatusUC extends UseCase<
  { id: string; data: UpdateSubCategoryStatusEX },
  SubCategoryEntity
> {
  constructor(private readonly repo: SubcategoryImplement) {
    super();
  }

  async execute(input: {
    id: string;
    data: UpdateSubCategoryStatusEX;
  }): Promise<SubCategoryEntity> {
    const exists = await this.repo.exists(input.id);
    if (!exists) {
      throw new AppError("sub category not found", 404, ErrorCode.NOT_FOUND);
    }
    const updated = await this.repo.update(input.id, input.data);
    if (!updated) {
      throw new AppError(
        "sub category status update failed",
        400,
        ErrorCode.BAD_REQUEST,
      );
    }
    return updated;
  }
}

export class ListSubCategoriesUC extends UseCase<
  Partial<QueryResult>,
  PaginatedResult<SubCategoryEntity>
> {
  constructor(private readonly repo: SubcategoryImplement) {
    super();
  }

  async execute(
    query: Partial<QueryResult>,
  ): Promise<PaginatedResult<SubCategoryEntity>> {
    return this.repo.list(query);
  }
}
