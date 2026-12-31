import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cache } from "react";
import { loadSeriesCategories } from "@/app/services/testSeriesCatalog";
import TestCatalogPage, { type TestCatalogQuery } from "@/components/tests/test-catalog-page";
import { testCategorySlug } from "@/components/tests/test-category-path";

type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<TestCatalogQuery>;
};

const findCategory = cache(async (slug: string) => {
  const categories = await loadSeriesCategories();
  return categories.find(category => !category.parent &&
    testCategorySlug(category) + "-practice-test" === slug.toLowerCase());
});

export async function generateMetadata({ params }: Pick<Props, "params">): Promise<Metadata> {
  const category = await findCategory((await params).slug);
  if (!category) return { title: "Practice Test Category | Ooshas Prep", robots: { index: false, follow: true } };
  return {
    title: category.name + " Practice Tests | Ooshas Prep",
    description: "Explore " + category.name + " full mock tests, sectional tests and quizzes.",
    robots: { index: false, follow: true },
  };
}

export default async function CategoryTestsPage({ params, searchParams }: Props) {
  const category = await findCategory((await params).slug);
  if (!category) notFound();
  return <TestCatalogPage searchParams={searchParams} categoryPage={category} />;
}
