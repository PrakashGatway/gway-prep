import { permanentRedirect } from "next/navigation";

export default async function LegacyAuthorPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  permanentRedirect(`/author/${encodeURIComponent(slug)}`);
}
