import { Model, SortOrder } from "mongoose";
import { CategoryEntity } from "@/domain/entities/category.entity";
import { CategoryMapper } from "@/infra/mappers/category.mapper";
import { categoryDB } from "@/infra/db/category.db";
import {
  CreateCategoryInput,
  UpdateCategoryInput,
} from "@/presentation/validator/category.v";
import { PaginatedResult, QueryResult } from "@/types";
import { CategoryDocument } from "@/domain/types/category.types";
import { CategoryImplement } from "@/app/rules/category.impl";

export class CategoryRepo implements CategoryImplement {
  constructor(private readonly db: Model<CategoryDocument>) {}

  async create(item: CreateCategoryInput): Promise<CategoryEntity> {
    const doc = await this.db.create(item);
    return CategoryMapper.toDomain(doc.toObject());
  }

  async findById(id: string): Promise<CategoryEntity | null> {
    const doc = await this.db.findById(id).populate("products");
    if (!doc) return null;
    return CategoryMapper.toDomain(doc.toObject());
  }

  async findByName(name: string): Promise<CategoryEntity | null> {
    const doc = await this.db.findOne({ name });
    if (!doc) return null;
    return CategoryMapper.toDomain(doc.toObject());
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
    item: UpdateCategoryInput,
  ): Promise<CategoryEntity | null> {
    const doc = await this.db
      .findByIdAndUpdate(id, item, { new: true })
      .populate("products");
    if (!doc) return null;
    return CategoryMapper.toDomain(doc.toObject());
  }

  async archive(id: string): Promise<CategoryEntity | null> {
    const doc = await this.db.findById(id);
    if (!doc) return null;
    const entity = CategoryMapper.toDomain(doc.toObject());
    entity.archive();
    if (entity.status !== "archive") entity.transition("archive");
    const updated = await this.db
      .findByIdAndUpdate(id, CategoryMapper.toPersistence(entity), {
        new: true,
      })
      .populate("products");
    if (!updated) return null;
    return CategoryMapper.toDomain(updated.toObject());
  }

  async restore(id: string): Promise<CategoryEntity | null> {
    const doc = await this.db.findById(id);
    if (!doc) return null;
    const entity = CategoryMapper.toDomain(doc.toObject());
    entity.unarchive();
    if (entity.status !== "active") entity.transition("active");
    const updated = await this.db
      .findByIdAndUpdate(id, CategoryMapper.toPersistence(entity), {
        new: true,
      })
      .populate("products");
    if (!updated) return null;
    return CategoryMapper.toDomain(updated.toObject());
  }

  async delete(id: string): Promise<CategoryEntity | null> {
    const doc = await this.db.findByIdAndDelete(id).populate("products");
    if (!doc) return null;
    return CategoryMapper.toDomain(doc.toObject());
  }

  async list(
    query: Partial<QueryResult>,
  ): Promise<PaginatedResult<CategoryEntity>> {
    const page = Math.max(1, Number(query.page ?? 1));
    const limit = Math.max(1, Number(query.limit ?? 10));
    const skip = (page - 1) * limit;

    const filter: Record<string, unknown> = {};
    if (query.search) {
      filter.$or = [
        { name: { $regex: query.search, $options: "i" } },
        { slug: { $regex: query.search, $options: "i" } },
      ];
    }

    const sort: Record<string, SortOrder> = {};
    if (query.sort) {
      const sortFields = query.sort.split(",");
      for (const field of sortFields) {
        const [k, ...rest] = field.split(":");
        const order = rest[0] === "desc" ? -1 : 1;
        if (k) sort[k] = order;
      }
    }
    if (Object.keys(sort).length === 0) {
      sort.createdAt = -1;
    }

    const projection = query.fields
      ? query.fields.split(",").filter(Boolean).join(" ")
      : undefined;

    const [total, docs] = await Promise.all([
      this.db.countDocuments(filter),
      this.db
        .find(filter, projection)
        .sort(sort)
        .skip(skip)
        .limit(limit)
        .populate("products")
        .lean<CategoryDocument[]>()
        .exec(),
    ]);

    const pages = Math.ceil(total / limit);
    const data = docs.map((doc) => CategoryMapper.toDomain(doc));

    return {
      data,
      meta: { total, limit, pages, page },
    };
  }
}

export const categoryRepo = new CategoryRepo(categoryDB);
