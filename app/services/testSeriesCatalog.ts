import { cachedPortalApiResponse } from "./publicContentCache";
import type { CatalogCategory, CatalogCourse, SeriesFilterOptions } from "@/components/course-catalog";

export type SeriesEntry = CatalogCourse & { createdAt?: string; description?: string; categoryId?: string; examName?: string };

type ApiSeries = {
  _id: string; title?: string; slug?: string; description?: string; shortDescription?: string;
  thumbnailPic?: string; category?: { _id?: string; name?: string } | string;
  exam?: { name?: string };
  defaultTestType?: string; totalTests?: number; validityDays?: number; createdAt?: string;
  pricing?: { isFree?: boolean };
};

export async function loadSeriesCatalog() {
  const first = await cachedPortalApiResponse("/mcu/series", { limit: 100, page: 1 });
  const rows: ApiSeries[] = Array.isArray(first.data?.data) ? [...first.data.data] : [];
  const total = Number(first.data?.pagination?.total || rows.length);
  const pages = Math.ceil(total / 100);
  if (pages > 1) {
    const rest = await Promise.all(Array.from({ length: pages - 1 }, (_, index) =>
      cachedPortalApiResponse("/mcu/series", { limit: 100, page: index + 2 }),
    ));
    rows.push(...rest.flatMap(result => Array.isArray(result.data?.data) ? result.data.data : []));
  }
  const entries: SeriesEntry[] = rows.filter(row => row?._id && row.title).map(row => ({
    _id: row._id, title: row.title!, slug: row.slug || row._id,
    shortDescription: row.shortDescription || row.description, description: row.description,
    thumbnail: { url: row.thumbnailPic }, totalTests: row.totalTests, validityDays: row.validityDays,
    defaultTestType: row.defaultTestType, isFree: row.pricing?.isFree, createdAt: row.createdAt,
    examName: row.exam?.name || (typeof row.category === "object" ? row.category?.name : undefined),
    categoryId: typeof row.category === "string" ? row.category : row.category?._id,
  }));
  const options: SeriesFilterOptions = {
    testTypes: [...new Set(entries.flatMap(row => row.defaultTestType ? [row.defaultTestType] : []))].sort(),
    validityDays: [...new Set(entries.flatMap(row => row.validityDays && row.validityDays > 0 ? [row.validityDays] : []))].sort((a, b) => a - b),
    hasFreeField: entries.some(row => typeof row.isFree === "boolean"),
  };
  return { entries, options };
}

export async function loadSeriesCategories(): Promise<CatalogCategory[]> {
  const first = await cachedPortalApiResponse("/categories", { limit: 100, page: 1, isActive: "true" });
  const categories: CatalogCategory[] = first.data?.data || [];
  const total = Number(first.data?.total || first.data?.pagination?.total || categories.length);
  if (total <= 100) return categories;
  const rest = await Promise.all(Array.from({ length: Math.ceil(total / 100) - 1 }, (_, index) =>
    cachedPortalApiResponse("/categories", { limit: 100, page: index + 2, isActive: "true" }),
  ));
  return categories.concat(rest.flatMap(result => result.data?.data || []));
}
