import { DynamicDetail } from "@/components/site/dynamic-detail";
import { articles } from "@/data/content";
import { articleSchema, detailMetadata, JsonLd } from "@/lib/seo";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = articles.find((article) => article.slug === slug);
  return item ? detailMetadata("blog", item) : {};
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = articles.find((article) => article.slug === slug);
  if (!item) notFound();
  return (
    <>
      <JsonLd data={articleSchema(item)} />
      <DynamicDetail type="blog" />
    </>
  );
}
