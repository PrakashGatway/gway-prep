import { notFound } from "next/navigation";
import CourseDetail from "@/components/sat-courses/coursesDetail";
import { cachedPortalApiResponse } from "@/app/services/publicContentCache";
import { getPageInfo } from "@/app/services/publicContentCache";
import type { Metadata } from "next";

type CourseParams = { params: Promise<{ slug: string }> };

async function getCourse(slug: string) {
  // Route parameters can retain URL escapes for slugs containing spaces or +.
  // Decode once before encoding the API path segment.
  let lookup = slug;
  try {
    lookup = decodeURIComponent(slug);
  } catch {
    /* Keep malformed input as-is. */
  }
  try {
    const response = await cachedPortalApiResponse(
      `/courses/${encodeURIComponent(lookup)}`,
    );
    const course = response.data?.data;
    if (!course) notFound();
    return course;
  } catch (error) {
    if ((error as { response?: { status?: number } }).response?.status === 404)
      notFound();
    throw error;
  }
}

export async function generateMetadata({
  params,
}: CourseParams): Promise<Metadata> {
  const { slug } = await params;
  const course = await getCourse(slug);
  // Website pages store nested paths using a hyphenated slug.
  let savedPage = await getPageInfo(`courses-${slug}`).catch(() => null);
  if (!savedPage || Array.isArray(savedPage)) {
    const flatPage = await getPageInfo(slug).catch(() => null);
    const canonicalPath = String(flatPage?.seoMeta?.canonicalUrl || "")
      .replace(/^https?:\/\/[^/]+/i, "")
      .replace(/^\/+|\/+$/g, "");
    if (
      flatPage &&
      !Array.isArray(flatPage) &&
      (canonicalPath === `courses/${slug}` ||
        flatPage.seoMeta?.duplicateOf === "courses")
    ) {
      savedPage = flatPage;
    }
  }
  const seo =
    (savedPage && !Array.isArray(savedPage) ? savedPage.seoMeta : null) || {};
  const title = seo.title?.trim() || course.title;
  const fallbackDescription = (
    course.shortDescription ||
    course.description ||
    ""
  )
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 160);
  const description = seo.description?.trim() || fallbackDescription;
  return {
    title,
    robots: { index: false, follow: true },
    ...(description ? { description } : {}),
    ...(seo.keywords ? { keywords: seo.keywords } : {}),
    ...(seo.canonicalUrl
      ? { alternates: { canonical: seo.canonicalUrl } }
      : {}),
    openGraph: {
      title: seo.ogTitle?.trim() || title,
      ...(description || seo.ogDescription
        ? { description: seo.ogDescription?.trim() || description }
        : {}),
      ...(seo.ogImage ? { images: [seo.ogImage] } : {}),
      type: "website",
    },
    ...(seo.ogImage
      ? {
          twitter: {
            card: "summary_large_image",
            title: seo.ogTitle?.trim() || title,
            description: seo.ogDescription?.trim() || description,
            images: [seo.ogImage],
          },
        }
      : {}),
  };
}

export default async function Page({ params }: CourseParams) {
  const { slug } = await params;
  const course = await getCourse(slug);
  const categoryId = course.categoryInfo?._id || course.category;
  let relatedCourses = [];
  if (typeof categoryId === "string" && categoryId) {
    try {
      const result = await cachedPortalApiResponse("/courses", {
        category: categoryId,
        limit: 13,
        page: 1,
      });
      relatedCourses = (result.data?.data || [])
        .filter(
          (item: { _id: string; slug: string }) =>
            item._id !== course._id && item.slug !== course.slug,
        )
        .slice(0, 12);
    } catch (error) {
      console.error("Related courses could not be loaded:", error);
    }
  }
  return <CourseDetail CourseDetail={course} relatedCourses={relatedCourses} />;
}
