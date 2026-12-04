import { notFound } from "next/navigation";
import Auther from "@/components/auther";
import { cachedSiteApiResponse } from "@/app/services/publicContentCache";
import type { Metadata } from "next";
import { cache } from "react";

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.ooshasprep.com").replace(/\/+$/, "");

interface PageProps {
  params: Promise<{ slug: string }>;
}

async function getRelatedBlogs() {
  try {
    const response = await cachedSiteApiResponse(
      `/admin/blogs?page=1&limit=4`
    );

    return response.data?.data || [];
  } catch (error) {
    console.error("Related blogs fetch error:", error);
    return [];
  }
}

const getAuthorData = cache(async (slug: string) => {
  try {
  console.log(slug, 'data')

    const response = await cachedSiteApiResponse(
      `/admin/auther?slug=${encodeURIComponent(slug)}`
    );

    console.log(response.data?.data,"update")
    return response.data?.data || null;
  } catch (error) {
    console.error("Author fetch error:", error);
    return null;
  }
});

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const author = await getAuthorData(slug);
  if (!author) notFound();
  const canonical = author.canonicalUrl?.trim() || undefined;
  const title = author.metaTitle?.trim();
  const description = author.metaDescription?.trim();
  const keywords = author.metaKeywords?.split(",").map((word: string) => word.trim()).filter(Boolean);
  const image = author.image && author.image !== "oijoij" ? author.image : undefined;
  return {
    metadataBase: new URL(SITE_URL),
    title: title ? { absolute: title } : null,
    description: description || null,
    keywords: keywords?.length ? keywords : null,
    alternates: canonical ? { canonical } : null,
    openGraph: {
      title: title || null,
      description: description || null,
      url: canonical || null,
      type: "profile",
      images: image ? [{ url: image, alt: author.name }] : [],
    },
    twitter: {
      card: image ? "summary_large_image" : "summary",
      title: title || null,
      description: description || null,
      images: image ? [image] : [],
    },
  };
}

export default async function BlogDetailsPage({
  params,
}: PageProps) {
  const { slug } = await params;

  // Fetch author and related blogs at the same time
  const [authorData, relatedBlogs] = await Promise.all([
    getAuthorData(slug),
    getRelatedBlogs(),
  ]);

  if (!authorData) {
    notFound();
  }

  return (
    <Auther
      slug={slug}
      author={authorData}
      relatedBlogs={relatedBlogs}
    />
  );
}
