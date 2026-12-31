import type { Metadata } from "next";
import CourseCatalog from "@/components/course-catalog";
import { loadSeriesCatalog, loadSeriesCategories } from "@/app/services/testSeriesCatalog";
import CountryWrittenTestimonials from "@/components/country-written-testimonials";
import { getCatalogTestimonials } from "@/app/services/catalogTestimonials";

export const metadata: Metadata = {
  title: "Explore Test Series | Ooshas Prep",
  description: "Browse Ooshas Prep test series by exam, test type and validity.",
  robots: { index: false, follow: true },
};

type Query = Record<string, string | string[] | undefined>;

export default async function TestSeriesPage({ searchParams }: { searchParams: Promise<Query> }) {
  const raw = await searchParams;
  const filters: Record<string, string> = {};
  for (const key of ["category", "search", "sort", "page", "free", "testType", "validity"]) {
    if (typeof raw[key] === "string" && raw[key].trim()) filters[key] = raw[key].trim();
  }
  const page = Math.max(1, Math.min(100000, parseInt(filters.page || "1", 10) || 1));
  const limit = 12;
  let categories: Awaited<ReturnType<typeof loadSeriesCategories>> = [];
  let catalog: Awaited<ReturnType<typeof loadSeriesCatalog>> = {
    entries: [], options: { testTypes: [], validityDays: [], hasFreeField: false },
  };
  let error = false;
  try {
    [categories, catalog] = await Promise.all([loadSeriesCategories(), loadSeriesCatalog()]);
  } catch (err) {
    console.error("Test series catalog could not be loaded:", err);
    error = true;
  }
  const category = categories.find(c => c._id === filters.category || c.slug?.toLowerCase() === filters.category?.toLowerCase());
  const search = (filters.search || "").toLowerCase();
  const entries = catalog.entries.filter(item =>
    (!filters.category || Boolean(category && item.categoryId === category._id)) &&
    (!search || `${item.title} ${item.description || ""}`.toLowerCase().includes(search)) &&
    (!filters.testType || item.defaultTestType === filters.testType) &&
    (!filters.validity || String(item.validityDays) === filters.validity) &&
    (!['true', 'false'].includes(filters.free) || item.isFree === (filters.free === "true")),
  ).sort((a, b) => {
    if (filters.sort === "title" || filters.sort === "-title") {
      return a.title.localeCompare(b.title) * (filters.sort === "title" ? 1 : -1);
    }
    return ((Date.parse(a.createdAt || "") || 0) - (Date.parse(b.createdAt || "") || 0)) * (filters.sort === "createdAt" ? 1 : -1);
  });
  const relevantCategories = filters.category ? (category ? [category] : []) :
    categories.filter(c => !c.parent);
  const students = error ? [] : await getCatalogTestimonials(relevantCategories.map(c => c.name));
  const exam = relevantCategories.length === 1 ? relevantCategories[0].name.trim().toUpperCase().split(/\s+/)[0] : undefined;
  return <CourseCatalog key={JSON.stringify(filters)} kind="test-series" categories={categories}
    courses={entries.slice((page - 1) * limit, page * limit)} filters={filters} total={entries.length}
    page={page} limit={limit} error={error} seriesOptions={catalog.options}
    testimonials={<CountryWrittenTestimonials students={students} exam={exam} />} />;
}
