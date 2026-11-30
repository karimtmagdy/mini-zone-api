export const BRAND_TRANSITIONS = {
  active: ["inactive", "archive"],
  inactive: ["active", "archive"],
  archive: ["active"],
} as const;

export type BrandStatus = keyof typeof BRAND_TRANSITIONS;

export const BRAND_STATUS = Object.keys(BRAND_TRANSITIONS) as BrandStatus[];

export interface BrandFields {
  name: string;
  readonly slug: string;
  readonly products: number;
}

export interface BrandProps extends BrandFields {
  status: BrandStatus;
  isArchived: boolean;
  archivedAt: Date | null;
}
