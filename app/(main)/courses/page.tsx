import CourseCatalog, {
  type CatalogCategory,
  type CatalogCourse,
} from "@/components/course-catalog";
import { cachedPortalApiResponse } from "@/app/services/publicContentCache";
import { redirect } from "next/navigation";
import type { Metadata } from "next";
import CountryWrittenTestimonials from "@/components/country-written-testimonials";
import { getCatalogTestimonials } from "@/app/services/catalogTestimonials";

export const metadata: Metadata = {
  title: "Explore Courses | Ooshas Prep",
  description: "Browse Ooshas Prep courses by category, level, language and learning mode.",
  robots: { index: false, follow: true },
};

type Query = Record<string, string | string[] | undefined>;

export default async function CoursesPage({
  searchParams,
}: {
  searchParams: Promise<Query>;
}) {
  const raw = await searchParams;
  const keys = [
    "category",
    "search",
    "level",
    "mode",
    "language",
    "featured",
    "sort",
    "page",
  ];
  const filters: Record<string, string> = {};
  for (const key of keys) {
    const value = raw[key];
    if (typeof value === "string" && value.trim()) filters[key] = value.trim();
  }
  const page = Math.max(
    1,
    Math.min(100000, parseInt(filters.page || "1", 10) || 1),
  );
  const limit = 12;
  let categories: CatalogCategory[] = [];
  let courses: CatalogCourse[] = [];
  let total = 0;
  let error = false;
  try {
    // The category endpoint is paginated; load all pages for the filter.
    const first = await cachedPortalApiResponse("/categories", {
      limit: 100,
      page: 1,
      isActive: "true",
    });
    categories = first.data?.data || [];
    const count = Number(first.data?.total || categories.length);
    if (count > 100) {
      const rest = await Promise.all(
        Array.from({ length: Math.ceil(count / 100) - 1 }, (_, i) =>
          cachedPortalApiResponse("/categories", {
            limit: 100,
            page: i + 2,
            isActive: "true",
          }),
        ),
      );
      categories = categories.concat(
        rest.flatMap((result) => result.data?.data || []),
      );
    }
  } catch (err) {
    console.error("Course categories could not be loaded:", err);
    error = true;
  }

  const resolveCategory = (value: string) =>
    categories.find(
      (cat) =>
        cat._id === value || cat.slug?.toLowerCase() === value.toLowerCase(),
    );
  const firstCategory = categories.find((cat) => !cat.parent);
  if (!filters.category && firstCategory) {
    const query = new URLSearchParams(filters);
    query.set("category", firstCategory.slug || firstCategory._id);
    redirect(`/courses?${query}`);
  }
  const category = filters.category
    ? resolveCategory(filters.category)
    : undefined;
  const invalidCategory = Boolean(filters.category && !category);
  if (!invalidCategory) {
    const apiFilters: Record<string, string | number> = { page, limit };
    for (const key of [
      "search",
      "level",
      "mode",
      "language",
      "featured",
      "sort",
    ]) {
      if (filters[key]) apiFilters[key] = filters[key];
    }
    if (category) apiFilters.category = category._id;
    try {
      const result = await cachedPortalApiResponse("/courses", apiFilters);
      courses = result.data?.data || [];
      total = Number(result.data?.total || 0);
    } catch (err) {
      console.error("Course catalog could not be loaded:", err);
      error = true;
    }
  }
  const exam = category?.name?.trim().toUpperCase().split(/\s+/)[0];
  const students = exam && !error ? await getCatalogTestimonials([exam]) : [];
  return (
    <CourseCatalog
      key={JSON.stringify(filters)}
      categories={categories}
      courses={courses}
      filters={filters}
      total={total}
      page={page}
      limit={limit}
      error={error}
      testimonials={<CountryWrittenTestimonials students={students} exam={exam} />}
    />
  );
}
