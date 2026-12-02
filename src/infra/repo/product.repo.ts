import { Model } from "mongoose";
import { ProductMapper } from "@/infra/mappers/product.mapper";
import { ProductEntity } from "@/domain/entities/product.entity";
import { productDB } from "@/infra/db/product.db";
import { PaginatedResult, QueryResult } from "@/types";
import {
  CreateProductInput,
  UpdateProductInput,
} from "@/presentation/validator/product.v";
import { APIFeatures } from "@/common/api/api-feat";
import { ProductDocument } from "@/domain/types/product.types";
import { ProductImplement } from "@/app/rules/product.impl";

export class ProductRepo implements ProductImplement {
  constructor(private readonly db: Model<ProductDocument>) {}

  async create(item: CreateProductInput): Promise<ProductEntity> {
    const doc = await this.db.create(item);
    return ProductMapper.toDomain(doc.toObject());
  }

  async findById(id: string): Promise<ProductEntity | null> {
    const doc = await this.db.findById(id);
    // .populate("productList");
    if (!doc) return null;
    return ProductMapper.toDomain(doc.toObject());
  }

  async findByName(name: string): Promise<ProductEntity | null> {
    const doc = await this.db.findOne({ name });
    if (!doc) return null;
    return ProductMapper.toDomain(doc.toObject());
  }

  async exists(id: string): Promise<boolean> {
    const exists = await this.db.exists({ _id: id });
    return exists !== null;
  }

  async counter(id: string): Promise<boolean> {
    const count = await this.db.countDocuments({ _id: id });
    return count > 0;
  }

  async update(
    id: string,
    item: UpdateProductInput,
  ): Promise<ProductEntity | null> {
    const doc = await this.db.findByIdAndUpdate(id, item, { new: true });
    if (!doc) return null;
    return ProductMapper.toDomain(doc.toObject());
  }

  async archive(id: string): Promise<ProductEntity | null> {
    const doc = await this.db.findById(id);
    if (!doc) return null;
    const entity = ProductMapper.toDomain(doc.toObject());
    entity.archive();
    if (entity.status !== "archive") entity.transition("archive");
    const updated = await this.db.findByIdAndUpdate(
      id,
      ProductMapper.toPersistence(entity),
      { new: true },
    );
    if (!updated) return null;
    return ProductMapper.toDomain(updated.toObject());
  }

  async restore(id: string): Promise<ProductEntity | null> {
    const doc = await this.db.findById(id);
    if (!doc) return null;
    const entity = ProductMapper.toDomain(doc.toObject());
    entity.unarchive();
    if (entity.status !== "active") entity.transition("active");
    const updated = await this.db.findByIdAndUpdate(
      id,
      ProductMapper.toPersistence(entity),
      { new: true },
    );
    if (!updated) return null;
    return ProductMapper.toDomain(updated.toObject());
  }

  async delete(id: string): Promise<ProductEntity | null> {
    const doc = await this.db.findByIdAndDelete(id);
    if (!doc) return null;
    return ProductMapper.toDomain(doc.toObject());
  }

  async list(
    query: Partial<QueryResult>,
  ): Promise<PaginatedResult<ProductEntity>> {
    const features = new APIFeatures<ProductDocument>(
      this.db,
      {
        page: query.page,
        limit: query.limit,
        search: query.search,
        fields: query.fields,
        sort: query.sort,
      },
      {
        filterFields: ["name", "status", "isArchived"],
        sortFields: ["name", "createdAt", "updatedAt", "status"],
        selectFields: [
          "name",
          "slug",
          "status",
          "isArchived",
          "archivedAt",
          "createdAt",
          "updatedAt",
        ],
        // populate: ["productList"],
        searchMode: "regex",
        searchFields: ["name", "slug"],
        defaultSort: "-createdAt",
      },
    )
      .filter()
      .search()
      .sort()
      .fields()
      .populate()
      .paginate();

    const { data, meta } = await features.execute();

    return {
      data: data.map((doc) => ProductMapper.toDomain(doc)),
      meta: {
        total: meta.total,
        limit: meta.limit,
        pages: meta.pages,
        page: meta.page,
      },
    };
  }
}

export const productRepo = new ProductRepo(productDB);
