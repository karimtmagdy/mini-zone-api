import { BrandEntity } from "@/domain/entities/brand.entity";
import { AppError, ErrorCode } from "@/common/api/api-error";
import { BrandImplement } from "@/app/rules/brand.impl";
import { PaginatedResult, QueryResult } from "@/types";
import { UseCase } from "@/common/use-case";
import {
  CreateBrandInput,
  UpdateBrandInput,
} from "@/presentation/validator/brand.v";

export class CreateBrandUC extends UseCase<CreateBrandInput, BrandEntity> {
  constructor(private readonly repo: BrandImplement) {
    super();
  }

  async execute(input: CreateBrandInput): Promise<BrandEntity> {
    const existing = await this.repo.findByName(input.name);
    if (existing) {
      throw new AppError(
        `brand with name "${input.name}" already exists`,
        409,
        ErrorCode.CONFLICT,
      );
    }
    return this.repo.create(input);
  }
}

export class GetBrandByIdUC extends UseCase<string, BrandEntity> {
  constructor(private readonly repo: BrandImplement) {
    super();
  }

  async execute(id: string): Promise<BrandEntity> {
    const entity = await this.repo.findById(id);
    if (!entity) {
      throw new AppError("brand not found", 404, ErrorCode.NOT_FOUND);
    }
    return entity;
  }
}

export class UpdateBrandUC extends UseCase<
  { id: string; data: UpdateBrandInput },
  BrandEntity
> {
  constructor(private readonly repo: BrandImplement) {
    super();
  }

  async execute(input: {
    id: string;
    data: UpdateBrandInput;
  }): Promise<BrandEntity> {
    const exists = await this.repo.exists(input.id);
    if (!exists) {
      throw new AppError("brand not found", 404, ErrorCode.NOT_FOUND);
    }
    if (input.data.name !== undefined) {
      const dup = await this.repo.findByName(input.data.name);
      if (dup && dup.id !== input.id) {
        throw new AppError(
          `brand with name "${input.data.name}" already exists`,
          409,
          ErrorCode.CONFLICT,
        );
      }
    }
    const updated = await this.repo.update(input.id, input.data);
    if (!updated) {
      throw new AppError("brand update failed", 400, ErrorCode.BAD_REQUEST);
    }
    return updated;
  }
}

export class DeleteBrandUC extends UseCase<string, BrandEntity> {
  constructor(private readonly repo: BrandImplement) {
    super();
  }

  async execute(id: string): Promise<BrandEntity> {
    const entity = await this.repo.delete(id);
    if (!entity) {
      throw new AppError("brand not found", 404, ErrorCode.NOT_FOUND);
    }
    return entity;
  }
}

export class ArchiveBrandUC extends UseCase<string, BrandEntity> {
  constructor(private readonly repo: BrandImplement) {
    super();
  }

  async execute(id: string): Promise<BrandEntity> {
    const existing = await this.repo.findById(id);
    if (!existing) {
      throw new AppError("brand not found", 404, ErrorCode.NOT_FOUND);
    }
    if (existing.isArchived) {
      throw new AppError("brand already archived", 409, ErrorCode.CONFLICT);
    }
    const entity = await this.repo.archive(id);
    if (!entity) {
      throw new AppError("brand not found", 404, ErrorCode.NOT_FOUND);
    }
    return entity;
  }
}

export class RestoreBrandUC extends UseCase<string, BrandEntity> {
  constructor(private readonly repo: BrandImplement) {
    super();
  }

  async execute(id: string): Promise<BrandEntity> {
    const existing = await this.repo.findById(id);
    if (!existing) {
      throw new AppError("brand not found", 404, ErrorCode.NOT_FOUND);
    }
    if (!existing.isArchived) {
      throw new AppError("brand already restored", 409, ErrorCode.CONFLICT);
    }
    const entity = await this.repo.restore(id);
    if (!entity) {
      throw new AppError("brand not found", 404, ErrorCode.NOT_FOUND);
    }
    return entity;
  }
}

export class UpdateBrandStatusUC extends UseCase<
  { id: string; data: UpdateBrandInput },
  BrandEntity
> {
  constructor(private readonly repo: BrandImplement) {
    super();
  }

  async execute(input: {
    id: string;
    data: UpdateBrandInput;
  }): Promise<BrandEntity> {
    const exists = await this.repo.exists(input.id);
    if (!exists) {
      throw new AppError("brand not found", 404, ErrorCode.NOT_FOUND);
    }
    const updated = await this.repo.update(input.id, input.data);
    if (!updated) {
      throw new AppError(
        "brand status update failed",
        400,
        ErrorCode.BAD_REQUEST,
      );
    }
    return updated;
  }
}

export class ListBrandsUC extends UseCase<
  Partial<QueryResult>,
  PaginatedResult<BrandEntity>
> {
  constructor(private readonly repo: BrandImplement) {
    super();
  }

  async execute(
    query: Partial<QueryResult>,
  ): Promise<PaginatedResult<BrandEntity>> {
    return this.repo.list(query);
  }
}
