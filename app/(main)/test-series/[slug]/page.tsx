import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { cookies } from "next/headers";
import DOMPurify from "isomorphic-dompurify";
import { serverInstance } from "@/services/axiosInstance";
import { loadSeriesCatalog } from "@/app/services/testSeriesCatalog";
import SeriesDetail from "@/components/test-series/series-detail";

type Props = { params: Promise<{ slug: string }> };

function findSeries(entries: Awaited<ReturnType<typeof loadSeriesCatalog>>["entries"], slug: string) {
  let decoded = slug;
  try { decoded = decodeURIComponent(slug); } catch { /* Keep the original slug. */ }
  return entries.find(item => item.slug === decoded || item._id === decoded || item.slug === slug);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = await loadSeriesCatalog().then(({ entries }) => findSeries(entries, slug)).catch(() => undefined);
  return { title: item ? `${item.title} | Ooshas Prep` : "Test Series | Ooshas Prep", robots: { index: false, follow: true } };
}

export default async function TestSeriesDetailPage({ params }: Props) {
  const [{ slug }, { entries }] = await Promise.all([params, loadSeriesCatalog()]);
  const item = findSeries(entries, slug);
  if (!item) notFound();
  const others = entries.filter(entry => entry._id !== item._id);
  const related = [
    ...others.filter(entry => item.categoryId && entry.categoryId === item.categoryId),
    ...others.filter(entry => !item.categoryId || entry.categoryId !== item.categoryId),
  ].slice(0, 12);
  let overview = "";
  let tests: { id: string; title: string; description?: string; types: string[]; questions?: number; minutes?: number }[] = [];
  let purchased = false;
  const token = (await cookies()).get("auth_token")?.value;
  if (token) {
    try {
      // The portal's detail endpoint requires authentication. Never cache user-specific access data.
      const response = await serverInstance.get(`/mcu/series/${encodeURIComponent(item._id)}`, {
        headers: { Authorization: `Bearer ${token}` }, timeout: 8000,
      });
      const detail = response.data?.data;
      if (detail?._id === item._id) {
        purchased = detail.isPurchased === true;
        overview = typeof detail.overview === "string" ? DOMPurify.sanitize(detail.overview) : "";
        tests = (Array.isArray(detail.tests) ? detail.tests : []).flatMap((entry: any) => {
          const data = entry?.testData;
          const id = String(entry?.test || "");
          if (!id || !data || data.isActive === false) return [];
          return [{ id, title: String(data.title || entry.label || "Test"), description: data.description,
            types: Array.isArray(data.testType) ? data.testType : [data.testType].filter(Boolean),
            questions: data.totalQuestions, minutes: data.totalDurationMinutes }];
        });
      }
    } catch {
      // A missing or expired session still leaves the public series information available.
    }
  }
  return <SeriesDetail series={item} overview={overview} tests={tests} purchased={purchased} related={related} />;
}
