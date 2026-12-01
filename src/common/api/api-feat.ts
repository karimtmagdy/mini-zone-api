import {
  type Model,
  type Query,
  type QueryFilter,
  type PopulateOptions,
  type SortOrder,
} from "mongoose";

export type QueryString = {
  [key: string]: string | string[] | number | undefined;
};

export type APIFeaturesMeta = {
  page: number;
  limit: number;
  total: number;
  pages: number;
  results: number;
};

export type APIFeaturesResult<T> = {
  data: T[];
  meta: APIFeaturesMeta;
};

export type APIFeaturesOptions<T> = {
  filterFields?: readonly (keyof T & string)[];
  sortFields?: readonly (keyof T & string)[];
  selectFields?: readonly (keyof T & string)[];
  populate?: readonly (string | PopulateOptions)[];
  /** Fields that `search()` matches against — used together with `searchMode: "regex"` */
  searchFields?: readonly (keyof T & string)[];
  /** Search matching mode: `$text` (default) or case-insensitive `$regex` */
  searchMode?: "text" | "regex";
  defaultSort?: string;
  defaultLimit?: number;
  maxLimit?: number;
};

export type APIFilter<T> = QueryFilter<T>;
export type APISort = Record<string, SortOrder>;

class APIFeatures<T extends object> {
  private readonly model: Model<T>;
  private readonly QS: QueryString;
  private readonly options: APIFeaturesOptions<T>;

  // private query: Query<unknown, T>;
  private query: Query<T[], T>;

  private filterConditions: Record<string, unknown>[] = [];
  private searchTerm: string | null = null;

  private page = 1;
  private limit: number;
  private skip = 0;

  private readonly DEFAULT_LIMIT = 10;
  private readonly MAX_LIMIT = 100;

  constructor(
    model: Model<T>,
    queryString: QueryString,
    options: APIFeaturesOptions<T> = {},
  ) {
    this.model = model;
    this.QS = queryString;
    this.options = options;

    this.limit = options.defaultLimit ?? this.DEFAULT_LIMIT;

    this.query = this.model.find() as Query<T[], T>;
  }

  private buildFilter(): QueryFilter<T> {
    const conditions = [...this.filterConditions];
    const term = this.searchTerm;

    if (term) {
      const fields = this.options.searchFields ?? [];

      if (this.options.searchMode === "regex" && fields.length > 0) {
        conditions.push({
          $or: fields.map((field) => ({
            [field]: { $regex: term, $options: "i" },
          })),
        });
      } else {
        conditions.push({
          $text: {
            $search: term,
          },
        });
      }
    }

    if (conditions.length === 0) return {};

    if (conditions.length === 1) {
      return conditions[0] as QueryFilter<T>;
    }

    return {
      $and: conditions,
    } as QueryFilter<T>;
  }

  private refreshQuery(): void {
    this.query = this.model.find(this.buildFilter()) as Query<T[], T>;
  }

  // 1. FILTER
  filter(): this {
    const allowedFields = new Set<string>(this.options.filterFields ?? []);

    const operators = ["eq", "ne", "gt", "gte", "lt", "lte", "in", "nin"];

    for (const [key, rawValue] of Object.entries(this.QS)) {
      if (
        ["page", "limit", "sort", "fields", "search", "skip"].includes(key) ||
        rawValue === undefined
      ) {
        continue;
      }

      const match =
        /^([a-zA-Z][a-zA-Z0-9_]*)(?:\[(eq|ne|gt|gte|lt|lte|in|nin)\])?$/.exec(
          key,
        );

      if (!match) continue;

      const field = match[1];
      const operator = match[2] ?? "eq";

      if (!field || !allowedFields.has(field)) continue;
      if (!operators.includes(operator)) continue;

      const value = Array.isArray(rawValue) ? rawValue.join(",") : String(rawValue);

      if (operator === "eq") {
        this.filterConditions.push({
          [field]: value,
        });
        continue;
      }

      const parsedValue =
        operator === "in" || operator === "nin"
          ? value.split(",").map((item) => item.trim())
          : value;

      this.filterConditions.push({
        [field]: {
          [`$${operator}`]: parsedValue,
        },
      });
    }

    this.refreshQuery();

    return this;
  }

  // 2. SEARCH
  search(): this {
    const search = this.QS.search;

    if (typeof search === "string" && search.trim()) {
      this.searchTerm = search.trim();
    }

    this.refreshQuery();

    return this;
  }

  // Parse a sort string into a mongoose sort object.
  // Accepts both "field:desc,field2" and "-field,field2" formats.
  private parseSort(
    input: string,
    allowedFields?: Set<string>,
  ): Record<string, SortOrder> {
    const sortObject: Record<string, SortOrder> = {};

    for (const item of input.split(",")) {
      const [rawField = "", direction] = item.split(":");
      const field = rawField.replace(/^[+-]/, "").trim();

      if (!field) continue;
      if (allowedFields && !allowedFields.has(field)) continue;

      const descending = direction
        ? direction.trim().toLowerCase() === "desc"
        : rawField.startsWith("-");

      sortObject[field] = descending ? -1 : 1;
    }

    return sortObject;
  }

  // 3. SORT
  sort(): this {
    const allowedFields = new Set<string>(this.options.sortFields ?? []);

    const requestedSort = this.QS.sort;

    let sortObject: Record<string, SortOrder> =
      typeof requestedSort === "string" && requestedSort.trim()
        ? this.parseSort(requestedSort, allowedFields)
        : {};

    if (Object.keys(sortObject).length === 0) {
      sortObject = this.parseSort(this.options.defaultSort ?? "-createdAt");
    }

    // Stable sorting
    if (!("_id" in sortObject)) {
      sortObject._id = 1;
    }

    this.query = this.query.sort(sortObject);

    return this;
  }

  // 4. FIELDS
  fields(): this {
    const requestedFields = this.QS.fields;

    if (typeof requestedFields !== "string" || !requestedFields.trim()) {
      this.query = this.query.select("-__v");
      return this;
    }

    const allowedFields = new Set<string>(this.options.selectFields ?? []);

    const fields = requestedFields
      .split(",")
      .map((field) => field.trim())
      .filter((field) => allowedFields.has(field));

    this.query = fields.length
      ? this.query.select(fields.join(" "))
      : this.query.select("-__v");

    return this;
  }

  // 5. POPULATE
  populate(
    fields: readonly (string | PopulateOptions)[] = this.options.populate ?? [],
  ): this {
    // for (const field of fields) {
    //   this.query = this.query.populate(field);
    // }
    if (fields.length > 0) {
      this.query = this.query.populate([...fields]);
    }

    return this;
  }

  // 6. PAGINATION
  paginate(): this {
    const page = Number(this.QS.page);
    const limit = Number(this.QS.limit);

    this.page = Number.isSafeInteger(page) && page > 0 ? page : 1;

    const maxLimit = this.options.maxLimit ?? this.MAX_LIMIT;
    const defaultLimit = this.options.defaultLimit ?? this.DEFAULT_LIMIT;

    this.limit =
      Number.isSafeInteger(limit) && limit > 0
        ? Math.min(limit, maxLimit)
        : defaultLimit;

    this.skip = (this.page - 1) * this.limit;

    this.query = this.query.skip(this.skip).limit(this.limit);

    return this;
  }

  // 7. BUILD
  build(): Query<T[], T> {
    // build(): Query<unknown, T> {
    return this.query;
  }

  // 8. EXECUTE
  async execute(): Promise<APIFeaturesResult<T>> {
    const filter = this.buildFilter();

    const [total, data] = await Promise.all([
      this.model.countDocuments(filter).exec(),
      this.query.lean().exec(),
    ]);

    return {
      data: data as T[],
      meta: {
        page: this.page,
        limit: this.limit,
        total,
        pages: Math.ceil(total / this.limit),
        results: data.length,
      },
    };
  }
}

export { APIFeatures };
