import { unstable_cache } from "next/cache";
import axiosInstance from "@/app/lib/axios";
import { serverInstance } from "@/services/axiosInstance";
import { connectDB } from "@/app/lib/db";
import PageData from "@/app/Model/PageData";
import Student from "@/app/Model/Student";

// Server components can query their own database directly. Keep the result in
// the same JSON shape as the page API so client component props remain serializable.
const cachedPageInfo = unstable_cache(
  async (id: string) => {
    await connectDB();
    const page = await PageData.findOne({
      "seoMeta.isPublished": true,
      $or: [{ name: id.toLowerCase() }, { slug: id.toLowerCase() }],
    }).lean();
    return page ? JSON.parse(JSON.stringify(page)) : [];
  },
  ["public-page-info-v10"],
  { revalidate: 900, tags: ["public-pages"] },
);

const cachedPages = unstable_cache(
  async (limit: number) => {
    await connectDB();
    const pages = await PageData.find({})
      .select("name slug seoMeta")
      .sort({ createdAt: -1 })
      .limit(limit)
      .lean();
    return JSON.parse(JSON.stringify(pages));
  },
  ["public-page-list-v1"],
  { revalidate: 900, tags: ["public-pages"] },
);

// Cache only public GET responses. Arguments form part of the cache key, so
// each slug, page, search, and category has its own 15-minute entry.
export const cachedSiteApiResponse = unstable_cache(
  async (path: string, params?: Record<string, string | number>) => ({
    data: (await axiosInstance.get(path, { params })).data,
  }),
  ["public-site-api-v1"],
  { revalidate: 900 },
);

export const cachedPortalApiResponse = unstable_cache(
  async (path: string, params?: Record<string, string | number>) => ({
    data: (await serverInstance.get(path, { params })).data,
  }),
  ["public-portal-api-v1"],
  { revalidate: 900 },
);

export async function getPageInfo(id: string) {
  if (!id || id === "undefined") return [];
  try {
    const cached = await cachedPageInfo(id);
    if (!Array.isArray(cached)) return cached;
    // A page created after a cached miss must be available immediately.
    await connectDB();
    const page = await PageData.findOne({
      "seoMeta.isPublished": true,
      $or: [{ name: id.toLowerCase() }, { slug: id.toLowerCase() }],
    }).lean();
    return page ? JSON.parse(JSON.stringify(page)) : [];
  } catch (error) {
    console.error("Public page content fetch failed:", error);
    return [];
  }
}

export async function getPages(limit: string | number) {
  return cachedPages(Math.max(Number(limit) || 10, 1));
}

export const getNavbarCountryLinks = unstable_cache(async () => {
  await connectDB();
  const pages = await PageData.find({
    "seoMeta.isPublished": true,
    "sections.country-info.fields.exam": { $exists: true },
  }).select("sections.country-info.fields seoMeta.canonicalUrl").lean();
  return pages.flatMap((page: any) => {
    const info = page.sections?.["country-info"]?.fields || {};
    const exam = String(info.exam || "").trim().toLowerCase().replace(/\s+/g, "-");
    const country = String(info.country || "").trim();
    const slug = String(info.countrySlug || "").trim().toLowerCase();
    if (!exam || !country || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) return [];
    return [{ exam, country, slug: `${exam}/${slug}`, flag: String(info.flag || "") }];
  }).sort((a: any, b: any) => a.country.localeCompare(b.country));
}, ["navbar-country-links-v1"], { revalidate: 900, tags: ["public-pages"] });

export const getSatCountryLinks = unstable_cache(async () => {
  await connectDB();
  const pages = await PageData.find({
    "seoMeta.isPublished": true,
    "sections.country-info.fields.exam": /^sat$/i,
  }).select("sections.country-info.fields").lean();
  return pages.map((page: any) => {
    const info = page.sections?.["country-info"]?.fields || {};
    return { country: String(info.country || ""), slug: String(info.countrySlug || ""), flag: String(info.flag || "") };
  }).filter(item => item.country && /^[a-z0-9-]+$/i.test(item.slug))
    .sort((a, b) => a.country.localeCompare(b.country));
}, ["sat-country-links-v1"], { revalidate: 900, tags: ["public-pages"] });

export const getToeflCountryLinks = unstable_cache(async () => {
  await connectDB();
  const pages = await PageData.find({
    "seoMeta.isPublished": true,
    "sections.country-info.fields.exam": /^toefl$/i,
  }).select("sections.country-info.fields").lean();
  const seen = new Set<string>();
  return pages.flatMap((page: any) => {
    const info = page.sections?.["country-info"]?.fields || {};
    const slug = String(info.countrySlug || "").trim().toLowerCase();
    if (!info.country || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || seen.has(slug)) return [];
    seen.add(slug);
    return [{ name: String(info.country), slug }];
  }).sort((a, b) => a.name.localeCompare(b.name));
}, ["toefl-country-links-v1"], { revalidate: 900, tags: ["public-pages"] });

export async function getBlogCategory() {
  const response = await cachedSiteApiResponse("/admin/bloginfo");
  return response.data;
}

const cachedPublicStudents = unstable_cache(
  async (query: string, page: number, pageSize: number) => {
    await connectDB();
    const visibility = { isNew: { $ne: true } };
    if (query === "all") {
      return { data: JSON.parse(JSON.stringify(await Student.find(visibility).lean())) };
    }

    const search = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const filter = search
      ? {
          ...visibility,
          $or: ["name", "slug", "type", "university", "course"].map((field) => ({
            [field]: { $regex: search, $options: "i" },
          })),
        }
      : visibility;
    const skip = (page - 1) * pageSize;
    const [data, total] = await Promise.all([
      Student.aggregate([
        { $match: filter },
        { $sample: { size: skip + pageSize } },
        { $skip: skip },
        { $limit: pageSize },
      ]),
      Student.countDocuments(filter),
    ]);
    return {
      data: JSON.parse(JSON.stringify(data)),
      pagination: { total, page, limit: pageSize, totalPages: Math.ceil(total / pageSize) },
    };
  },
  ["public-students-db-v1"],
  { revalidate: 900, tags: ["public-students"] },
);

export async function getStudent(query = "", page = 1, limit = 10) {
  return cachedPublicStudents(query, page, limit);
}

export async function getHomeAchievers() {
  try {
    await connectDB();
    const students = await Student.find({
      isNew: true,
      type: "image",
    })
      .sort({ createdAt: -1 })
      .lean();
    return { data: JSON.parse(JSON.stringify(students)) };
  } catch (error) {
    console.error("Homepage achievers fetch failed:", error);
    return { data: [] };
  }
}

export async function getCourseAchievers(course: string) {
  try {
    await connectDB();
    const escaped = course.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const students = await Student.find({
      type: "image",
      course: { $regex: "^\\s*" + escaped + "(?:\\s|$)", $options: "i" },
    }).sort({ createdAt: -1 }).lean();
    return { data: JSON.parse(JSON.stringify(students)) };
  } catch (error) {
    console.error("Course achievers fetch failed:", error);
    return { data: [] };
  }
}

export async function getVideoTestimonials() {
  try {
    await connectDB();
    const students = await Student.find({
      type: "video",
      isNew: { $ne: true },
      video: { $exists: true, $nin: ["", null] },
    }).sort({ createdAt: -1 }).lean();
    return { data: JSON.parse(JSON.stringify(students)) };
  } catch (error) {
    console.error("Video testimonials fetch failed:", error);
    return { data: [] };
  }
}

export const getStudentBySlug = unstable_cache(
  async (slug: string) => {
    await connectDB();
    const student = await Student.findOne({ slug: slug.trim().toLowerCase(), isNew: { $ne: true } }).lean();
    return student ? JSON.parse(JSON.stringify(student)) : null;
  },
  ["public-student-by-slug-v1"],
  { revalidate: 900, tags: ["public-students"] },
);



// Country pages can use published student records even when they are not
// featured in the homepage ticker. Keep the homepage selection unchanged.
export const getCountryStudents = unstable_cache(
  async (exam: string) => {
    const key = String(exam || "").trim().toUpperCase();
    if (!/^[A-Z0-9]+$/.test(key)) return { data: [] };
    try {
      await connectDB();
      const escaped = key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const students = await Student.find({
      course: { $regex: "^\\s*" + escaped + "(?:\\s|$)", $options: "i" },
        $or: [{ isNew: { $ne: true } }, { isNew: true, type: "image" }],
      }).sort({ createdAt: -1 }).select("name course score university image imageAlt video type isNew message slug").lean();
      return { data: JSON.parse(JSON.stringify(students)) };
    } catch (error) {
      console.error("Country student records could not be loaded:", error);
      return { data: [] };
    }
  },
  ["country-students-v1"],
  { revalidate: 900, tags: ["public-students"] },
);
