import { Model } from "mongoose";
import { SubCategoryEntity } from "@/domain/entities/subcategory.entity";
import { CategoryMapper as SubcategoryMapper } from "@/infra/mappers/subcategory.mapper";
import { subcategoryDB } from "@/infra/db/subcategory.db";
import {
  CreateSubCategoryInput,
  UpdateSubCategoryInput,
} from "@/presentation/validator/subcategory.v";
import { PaginatedResult, QueryResult } from "@/types";
import { SubCategoryDocument } from "@/domain/types/subcategory.types";
import { SubcategoryImplement } from "@/app/rules/subcategory.impl";
import { APIFeatures } from "@/common/api/api-feat";

export class SubcategoryRepo implements SubcategoryImplement {
  constructor(private readonly db: Model<SubCategoryDocument>) {}

  async create(item: CreateSubCategoryInput): Promise<SubCategoryEntity> {
    const doc = await this.db.create(item);
    return SubcategoryMapper.toDomain(doc.toObject());
  }

  async findById(id: string): Promise<SubCategoryEntity | null> {
    const doc = await this.db.findById(id).populate("products");
    if (!doc) return null;
    return SubcategoryMapper.toDomain(doc.toObject());
  }

  async findByName(name: string): Promise<SubCategoryEntity | null> {
    const doc = await this.db.findOne({ name });
    if (!doc) return null;
    return SubcategoryMapper.toDomain(doc.toObject());
  }

  async exists(id: string): Promise<boolean> {
    const exists = await this.db.exists({ _id: id });
    return exists !== null;
  }

  async update(
    id: string,
    item: UpdateSubCategoryInput,
  ): Promise<SubCategoryEntity | null> {
    const doc = await this.db
      .findByIdAndUpdate(id, item, { new: true })
      .populate("products");
    if (!doc) return null;
    return SubcategoryMapper.toDomain(doc.toObject());
  }

  async archive(id: string): Promise<SubCategoryEntity | null> {
    const doc = await this.db.findById(id);
    if (!doc) return null;
    const entity = SubcategoryMapper.toDomain(doc.toObject());
    entity.archive();
    if (entity.status !== "archive") entity.transition("archive");
    const updated = await this.db
      .findByIdAndUpdate(id, SubcategoryMapper.toPersistence(entity), {
        new: true,
      })
      .populate("products");
    if (!updated) return null;
    return SubcategoryMapper.toDomain(updated.toObject());
  }

  async restore(id: string): Promise<SubCategoryEntity | null> {
    const doc = await this.db.findById(id);
    if (!doc) return null;
    const entity = SubcategoryMapper.toDomain(doc.toObject());
    entity.unarchive();
    if (entity.status !== "active") entity.transition("active");
    const updated = await this.db
      .findByIdAndUpdate(id, SubcategoryMapper.toPersistence(entity), {
        new: true,
      })
      .populate("products");
    if (!updated) return null;
    return SubcategoryMapper.toDomain(updated.toObject());
  }

  async delete(id: string): Promise<SubCategoryEntity | null> {
    const doc = await this.db.findByIdAndDelete(id).populate("products");
    if (!doc) return null;
    return SubcategoryMapper.toDomain(doc.toObject());
  }

  async list(
    query: Partial<QueryResult>,
  ): Promise<PaginatedResult<SubCategoryEntity>> {
    const features = new APIFeatures<SubCategoryDocument>(
      this.db,
      {
        page: query.page,
        limit: query.limit,
        search: query.search,
        fields: query.fields,
        sort: query.sort,
      },
      {
        filterFields: ["name", "status", "isArchived", "categoryIds"],
        sortFields: ["name", "createdAt", "updatedAt", "status"],
        selectFields: [
          "name",
          "slug",
          "status",
          "isArchived",
          "archivedAt",
          "categoryIds",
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
      data: data.map((doc) => SubcategoryMapper.toDomain(doc)),
      meta: {
        total: meta.total,
        limit: meta.limit,
        pages: meta.pages,
        page: meta.page,
      },
    };
  }
}

export const subcategoryRepo = new SubcategoryRepo(subcategoryDB);
