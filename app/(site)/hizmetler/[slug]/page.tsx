import { DynamicDetail } from "@/components/site/dynamic-detail";
import { services } from "@/data/content";
import { detailMetadata, JsonLd, serviceSchema } from "@/lib/seo";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = services.find((service) => service.slug === slug);
  return item ? detailMetadata("services", item) : {};
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = services.find((service) => service.slug === slug);
  if (!item) notFound();
  return (
    <>
      <JsonLd data={serviceSchema(item)} />
      <DynamicDetail type="services" />
    </>
  );
}
