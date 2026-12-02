import type { ReactNode } from "react";
import { SiteFooter, SiteHeader } from "@/components/site/shell";
import { JsonLd, siteSchema } from "@/lib/seo";
export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <JsonLd data={siteSchema} />
      <SiteHeader />
      {children}
      <SiteFooter />
    </>
  );
}
