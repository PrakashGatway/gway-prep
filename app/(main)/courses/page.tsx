import SATCourses from "@/components/sat-courses/courses";
import { cachedPortalApiResponse } from "@/app/services/publicContentCache";

export default async function CoursesPage({ searchParams }) {
  let Courses = [];
  let Category = [];
  let AllCourses = [];
  let isSat = null;

  // Next.js 15/16: searchParams can be a Promise
  const params = await searchParams;

  const search = params?.search || "";
  const sort = params?.sort || "";

  try {
    // 1. Get categories
    const [categoryRes, allCourseRes] = await Promise.all([
      cachedPortalApiResponse("/categories"),
      cachedPortalApiResponse("/courses", { limit: 20 }),
    ]);
    Category = categoryRes.data?.data || [];

    // 2. Get all courses
    AllCourses = allCourseRes.data?.data || [];

    // 3. Find SAT category
    isSat = Category.find(
      (cat) => cat.name?.toLowerCase() === "sat"
    );

    console.log("SAT Category:", isSat);

    // 4. Get SAT courses
    if (isSat?._id) {
      const courseRes = await cachedPortalApiResponse("/courses", {
        category: isSat._id,
        search,
        sort,
        limit: 20,
      });

      Courses = courseRes.data?.data || [];
    }
  } catch (err) {
    console.error("CoursesPage err:", err);
  }

  console.log("Courses:", Courses);
  console.log("All Courses:", AllCourses);

  return (
    <SATCourses
      courses={Courses}
      categories={isSat}
      allCourses={AllCourses}
    />
  );
}
