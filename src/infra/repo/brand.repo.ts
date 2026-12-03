import { Model } from "mongoose";
import { BrandImplement } from "@/app/rules/brand.impl";
import { BrandDocument } from "@/domain/types/brand.types";
import { BrandMapper } from "@/infra/mappers/brand.mapper";
import { BrandEntity } from "@/domain/entities/brand.entity";
import { brandDB } from "@/infra/db/brand.db";
import { PaginatedResult, QueryResult } from "@/types";
import {
  CreateBrandInput,
  UpdateBrandInput,
} from "@/presentation/validator/brand.v";
import { APIFeatures } from "@/common/api/api-feat";
export class BrandRepo implements BrandImplement {
  constructor(private readonly db: Model<BrandDocument>) {}

  async create(item: CreateBrandInput): Promise<BrandEntity> {
    const doc = await this.db.create(item);
    return BrandMapper.toDomain(doc.toObject());
  }

  async findById(id: string): Promise<BrandEntity | null> {
    const doc = await this.db.findById(id).populate("products");
    if (!doc) return null;
    return BrandMapper.toDomain(doc.toObject());
  }

  async findByName(name: string): Promise<BrandEntity | null> {
    const doc = await this.db.findOne({ name });
    if (!doc) return null;
    return BrandMapper.toDomain(doc.toObject());
  }

  async exists(id: string): Promise<boolean> {
    const exists = await this.db.exists({ _id: id });
    return exists !== null;
  }

  async counter(id: string): Promise<boolean> {
    const result = await this.db.updateOne(
      { _id: id },
      { $inc: { products: 1 } },
    );
    return result.modifiedCount > 0;
  }

  async update(
    id: string,
    item: UpdateBrandInput,
  ): Promise<BrandEntity | null> {
    const doc = await this.db
      .findByIdAndUpdate(id, item, { new: true })
      .populate("products");
    if (!doc) return null;
    return BrandMapper.toDomain(doc.toObject());
  }

  async archive(id: string): Promise<BrandEntity | null> {
    const doc = await this.db.findById(id);
    if (!doc) return null;
    const entity = BrandMapper.toDomain(doc.toObject());
    entity.archive();
    if (entity.status !== "archive") entity.transition("archive");
    const updated = await this.db
      .findByIdAndUpdate(id, BrandMapper.toPersistence(entity), { new: true })
      .populate("products");
    if (!updated) return null;
    return BrandMapper.toDomain(updated.toObject());
  }

  async restore(id: string): Promise<BrandEntity | null> {
    const doc = await this.db.findById(id);
    if (!doc) return null;
    const entity = BrandMapper.toDomain(doc.toObject());
    entity.unarchive();
    if (entity.status !== "active") entity.transition("active");
    const updated = await this.db
      .findByIdAndUpdate(id, BrandMapper.toPersistence(entity), { new: true })
      .populate("products");
    if (!updated) return null;
    return BrandMapper.toDomain(updated.toObject());
  }

  async delete(id: string): Promise<BrandEntity | null> {
    const doc = await this.db.findByIdAndDelete(id).populate("products");
    if (!doc) return null;
    return BrandMapper.toDomain(doc.toObject());
  }

  async list(
    query: Partial<QueryResult>,
  ): Promise<PaginatedResult<BrandEntity>> {
    const features = new APIFeatures<BrandDocument>(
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
        populate: ["products"],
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
      data: data.map((doc) => BrandMapper.toDomain(doc)),
      meta: {
        total: meta.total,
        limit: meta.limit,
        pages: meta.pages,
        page: meta.page,
      },
    };
  }
}

export const brandRepo = new BrandRepo(brandDB);
