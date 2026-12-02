import { DynamicDetail } from "@/components/site/dynamic-detail";
import { projects } from "@/data/content";
import { detailMetadata, JsonLd, projectSchema } from "@/lib/seo";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = projects.find((project) => project.slug === slug);
  return item ? detailMetadata("projects", item) : {};
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = projects.find((project) => project.slug === slug);
  if (!item) notFound();
  return (
    <>
      <JsonLd data={projectSchema(item)} />
      <DynamicDetail type="projects" />
    </>
  );
}
