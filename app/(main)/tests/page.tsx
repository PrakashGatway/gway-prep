import type { Metadata } from "next";
import TestCatalogPage, { type TestCatalogQuery } from "@/components/tests/test-catalog-page";

export const metadata: Metadata = {
  title: "Explore Practice Tests | Ooshas Prep",
  description: "Browse mock tests, sectional practice and quizzes by exam category and difficulty.",
  robots: { index: false, follow: true },
};

export default function TestsPage({ searchParams }: { searchParams: Promise<TestCatalogQuery> }) {
  return <TestCatalogPage searchParams={searchParams} />;
}
