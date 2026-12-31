type CategoryName = { name: string; slug?: string };

export function testCategorySlug(category: CategoryName): string {
  return (category.slug?.trim() || category.name)
    .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}

export function testCategoryPath(category: CategoryName): string {
  return "/tests/" + testCategorySlug(category) + "-practice-test";
}
