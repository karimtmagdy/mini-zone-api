import { AppError, ErrorCode } from "@/common/api/api-error";
import { UseCase } from "@/common/use-case";
import { ProductEntity } from "@/domain/entities/product.entity";
import { ProductImplement } from "@/app/rules/product.impl";
import {
  CreateProductInput,
  UpdateProductInput,
  UpdateProductStatusEX,
} from "@/presentation/validator/product.v";
import { PaginatedResult, QueryResult } from "@/types";

export class CreateProductUC extends UseCase<
  CreateProductInput,
  ProductEntity
> {
  constructor(private readonly repo: ProductImplement) {
    super();
  }

  async execute(input: CreateProductInput): Promise<ProductEntity> {
    const existing = await this.repo.findByName(input.name);
    if (existing) {
      throw new AppError(
        `product with name "${input.name}" already exists`,
        409,
        ErrorCode.CONFLICT,
      );
    }
    return this.repo.create(input);
  }
}

export class GetProductByIdUC extends UseCase<string, ProductEntity> {
  constructor(private readonly repo: ProductImplement) {
    super();
  }

  async execute(id: string): Promise<ProductEntity> {
    const entity = await this.repo.findById(id);
    if (!entity) {
      throw new AppError("product not found", 404, ErrorCode.NOT_FOUND);
    }
    return entity;
  }
}

export class UpdateProductUC extends UseCase<
  { id: string; data: UpdateProductInput },
  ProductEntity
> {
  constructor(private readonly repo: ProductImplement) {
    super();
  }

  async execute(input: {
    id: string;
    data: UpdateProductInput;
  }): Promise<ProductEntity> {
    const exists = await this.repo.exists(input.id);
    if (!exists) {
      throw new AppError("product not found", 404, ErrorCode.NOT_FOUND);
    }
    if (input.data.name !== undefined) {
      const dup = await this.repo.findByName(input.data.name);
      if (dup && dup.id !== input.id) {
        throw new AppError(
          `product with name "${input.data.name}" already exists`,
          409,
          ErrorCode.CONFLICT,
        );
      }
    }
    const updated = await this.repo.update(input.id, input.data);
    if (!updated) {
      throw new AppError("product update failed", 400, ErrorCode.BAD_REQUEST);
    }
    return updated;
  }
}

export class DeleteProductUC extends UseCase<string, ProductEntity> {
  constructor(private readonly repo: ProductImplement) {
    super();
  }

  async execute(id: string): Promise<ProductEntity> {
    const entity = await this.repo.delete(id);
    if (!entity) {
      throw new AppError("product not found", 404, ErrorCode.NOT_FOUND);
    }
    return entity;
  }
}

export class ArchiveProductUC extends UseCase<string, ProductEntity> {
  constructor(private readonly repo: ProductImplement) {
    super();
  }

  async execute(id: string): Promise<ProductEntity> {
    const existing = await this.repo.findById(id);
    if (!existing) {
      throw new AppError("product not found", 404, ErrorCode.NOT_FOUND);
    }
    if (existing.isArchived) {
      throw new AppError("product already archived", 409, ErrorCode.CONFLICT);
    }
    const entity = await this.repo.archive(id);
    if (!entity) {
      throw new AppError("product not found", 404, ErrorCode.NOT_FOUND);
    }
    return entity;
  }
}

export class RestoreProductUC extends UseCase<string, ProductEntity> {
  constructor(private readonly repo: ProductImplement) {
    super();
  }

  async execute(id: string): Promise<ProductEntity> {
    const existing = await this.repo.findById(id);
    if (!existing) {
      throw new AppError("product not found", 404, ErrorCode.NOT_FOUND);
    }
    if (!existing.isArchived) {
      throw new AppError("product already restored", 409, ErrorCode.CONFLICT);
    }
    const entity = await this.repo.restore(id);
    if (!entity) {
      throw new AppError("product not found", 404, ErrorCode.NOT_FOUND);
    }
    return entity;
  }
}

export class UpdateProductStatusUC extends UseCase<
  { id: string; data: UpdateProductStatusEX },
  ProductEntity
> {
  constructor(private readonly repo: ProductImplement) {
    super();
  }

  async execute(input: {
    id: string;
    data: UpdateProductStatusEX;
  }): Promise<ProductEntity> {
    const exists = await this.repo.exists(input.id);
    if (!exists) {
      throw new AppError("product not found", 404, ErrorCode.NOT_FOUND);
    }
    const updated = await this.repo.update(input.id, input.data);
    if (!updated) {
      throw new AppError(
        "product status update failed",
        400,
        ErrorCode.BAD_REQUEST,
      );
    }
    return updated;
  }
}

export class ListProductsUC extends UseCase<
  Partial<QueryResult>,
  PaginatedResult<ProductEntity>
> {
  constructor(private readonly repo: ProductImplement) {
    super();
  }

  async execute(
    query: Partial<QueryResult>,
  ): Promise<PaginatedResult<ProductEntity>> {
    return this.repo.list(query);
  }
}
