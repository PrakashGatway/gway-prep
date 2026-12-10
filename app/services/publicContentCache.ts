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
  ["public-page-info-v1"],
  { revalidate: 900 },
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
  { revalidate: 900 },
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
    return await cachedPageInfo(id);
  } catch (error) {
    console.error("Public page content fetch failed:", error);
    return [];
  }
}

export async function getPages(limit: string | number) {
  return cachedPages(Math.max(Number(limit) || 10, 1));
}

export async function getBlogCategory() {
  const response = await cachedSiteApiResponse("/admin/bloginfo");
  return response.data;
}

export async function getStudent(query = "", page = 1, limit = 10) {
  const params = new URLSearchParams({ query, page: String(page), limit: String(limit) });
  const response = await cachedSiteApiResponse(`/admin/student?${params.toString()}`);
  return response.data;
}

export async function getHomeAchievers() {
  try {
    await connectDB();
    const students = await Student.find({
      isNew: true,
      type: "image",
      message: { $exists: true, $ne: "" },
    })
      .sort({ createdAt: -1 })
      .lean();
    return { data: JSON.parse(JSON.stringify(students)) };
  } catch (error) {
    console.error("Homepage achievers fetch failed:", error);
    return { data: [] };
  }
}

export async function getVideoTestimonials() {
  try {
    await connectDB();
    const students = await Student.find({
      type: "video",
      video: { $exists: true, $nin: ["", null] },
    }).sort({ createdAt: -1 }).lean();
    return { data: JSON.parse(JSON.stringify(students)) };
  } catch (error) {
    console.error("Video testimonials fetch failed:", error);
    return { data: [] };
  }
}

export async function getStudentBySlug(slug: string) {
  const response = await cachedSiteApiResponse(`/admin/student?slug=${encodeURIComponent(slug)}`);
  return response.data?.data || null;
}
