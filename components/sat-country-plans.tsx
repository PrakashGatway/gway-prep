import { cachedPortalApiResponse } from "@/app/services/publicContentCache";
import RelatedCourseSlider from "./related-course-slider";
import type { CatalogCategory, CatalogCourse } from "./course-catalog";
import CountryDescription from "./country-description";

async function getCountryCourses(exam: string): Promise<CatalogCourse[]> {
  try {
    const first = await cachedPortalApiResponse("/categories", { limit: 100, page: 1, isActive: "true" });
    let categories: CatalogCategory[] = first.data?.data || [];
    const total = Number(first.data?.total || categories.length);
    const matchesExam = (category: CatalogCategory) =>
      [category.slug, category.name].some(value => value?.trim().toLowerCase() === exam.trim().toLowerCase());
    if (!categories.some(matchesExam) && total > 100) {
      const rest = await Promise.all(Array.from({ length: Math.ceil(total / 100) - 1 }, (_, i) =>
        cachedPortalApiResponse("/categories", { limit: 100, page: i + 2, isActive: "true" })
      ));
      categories = categories.concat(rest.flatMap(result => result.data?.data || []));
    }
    const category = categories.find(item => !item.parent && matchesExam(item)) || categories.find(matchesExam);
    if (!category) return [];
    const result = await cachedPortalApiResponse("/courses", { category: category._id, limit: 100, page: 1 });
    return result.data?.data || [];
  } catch (error) {
    console.error(`${exam} country courses could not be loaded:`, error);
    return [];
  }
}

export default async function SatCountryPlans({ content, exam = "SAT" }: { content: any; exam?: string }) {
  const courses = await getCountryCourses(exam);
  return (
    <section className="bg-[#f8f8f8] py-10 sm:py-14 lg:py-16">
      <div className="mx-auto w-full max-w-7xl px-4 lg:px-2">
        <header className="mx-auto mb-8 max-w-3xl text-center sm:mb-12">
          <h2 className="text-2xl font-bold leading-tight text-black sm:text-4xl">
            {content.title} <span className="text-[#f26a40]">{content.accentTitle}</span>
          </h2>
          {["SAT", "GRE", "PTE"].includes(exam) ? <CountryDescription value={content.description} className="mt-3 text-base leading-relaxed text-[#171717] sm:text-lg" /> : content.description && <p className="mt-3 text-base leading-relaxed text-[#171717] sm:text-lg">{content.description}</p>}
        </header>
        {courses.length ? <RelatedCourseSlider courses={courses} embedded /> : (
          <p className="text-center text-sm text-slate-600">No {exam} courses are available right now.</p>
        )}
      </div>
    </section>
  );
}
