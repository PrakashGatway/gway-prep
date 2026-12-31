import { cachedPortalApiResponse } from "@/app/services/publicContentCache";
import { loadSeriesCategories } from "@/app/services/testSeriesCatalog";
import TestCatalog, { type PublicTest, type TestCategory, type TestExam } from "@/components/tests/test-catalog";

export type TestCatalogQuery = Record<string, string | string[] | undefined>;
const types = ["full_length", "sectional", "quiz"];
const levels = ["Easy", "Medium", "Hard", "Mixed"];

export default async function TestCatalogPage({ searchParams, categoryPage }: {
  searchParams: Promise<TestCatalogQuery>; categoryPage?: TestCategory;
}) {
  const raw = await searchParams;
  const filters: Record<string, string> = {};
  for (const key of ["category", "exam", "search", "type", "difficulty", "access", "sort", "page"]) {
    const value = raw[key];
    if (typeof value === "string" && value.trim()) filters[key] = value.trim().slice(0, 100);
  }
  const page = Math.max(1, Math.min(100000, parseInt(filters.page || "1", 10) || 1));
  const limit = 12;
  let categories: TestCategory[] = [];
  let exams: TestExam[] = [];
  let tests: PublicTest[] = [];
  let total = 0;
  let error = false;
  try {
    categories = await loadSeriesCategories();
    const roots = categories.filter(c => !c.parent);
    const category = categoryPage
      ? roots.find(c => c._id === categoryPage._id)
      : roots.find(c => c._id === filters.category || (filters.category && c.slug?.toLowerCase() === filters.category.toLowerCase())) || roots[0];
    if (!category) {
      delete filters.category;
      return <TestCatalog categories={categories} exams={[]} tests={[]} filters={filters} page={page} limit={limit} total={0} error={false} />;
    }
    filters.category = category._id;

    const examParams: Record<string, string | number> = { limit: 100, page: 1, isActive: "true" };
    if (category) examParams.category = category._id;
    try {
      const firstExams = await cachedPortalApiResponse("/test/exams", examParams);
      exams = (firstExams.data?.data || []).map((e: any) => ({ _id: e._id, name: e.name }));
      const examPages = Math.min(50, Number(firstExams.data?.pages || 1));
      if (examPages > 1) {
        const rest = await Promise.all(Array.from({ length: examPages - 1 }, (_, i) =>
          cachedPortalApiResponse("/test/exams", { ...examParams, page: i + 2 })));
        exams.push(...rest.flatMap(r => (r.data?.data || []).map((e: any) => ({ _id: e._id, name: e.name }))));
      }
    } catch (err) {
      console.error("Test exam filters could not be loaded:", err);
    }

    if (filters.exam && !exams.some(e => e._id === filters.exam)) delete filters.exam;

    const sort = filters.sort || "newest";
    const params: Record<string, string | number> = {
      page, limit, sortBy: sort === "title" || sort === "title-desc" ? "title" : "createdAt",
      sortOrder: sort === "oldest" || sort === "title" ? "asc" : "desc",
    };
    if (category) params.category = category._id;
    if (filters.exam) params.examId = filters.exam;
    if (filters.search) params.search = filters.search;
    if (types.includes(filters.type)) params.testType = filters.type;
    if (levels.includes(filters.difficulty)) params.difficultyLabel = filters.difficulty;
    if (filters.access === "free" || filters.access === "paid") params.isFree = filters.access === "free" ? "true" : "false";
    const result = await cachedPortalApiResponse("/mcu/test", params);
    total = Number(result.data?.pagination?.total || 0);
    tests = (result.data?.data || []).map((t: any) => ({
      id: t._id, title: t.title, description: t.description,
      exam: t.exam?.name || "", type: t.testType, difficulty: t.difficultyLabel,
      minutes: t.totalDurationMinutes, questions: t.totalQuestions,
      free: t.isFree === true || t.pricing?.isFree === true,
      seriesOnly: t.seriesOnly === true || t.pricing?.seriesOnly === true,
      sellable: t.isSellable ?? t.pricing?.isSellable,
      thumbnail: t.thumbnailPic, language: typeof t.language === "string" ? t.language : undefined,
    }));
  } catch (err) {
    console.error("Public test catalog could not be loaded:", err);
    error = true;
  }
  return <TestCatalog key={JSON.stringify([categoryPage?._id, filters])} categoryPage={categoryPage} categories={categories} exams={exams} tests={tests}
    filters={filters} page={page} limit={limit} total={total} error={error} />;
}
