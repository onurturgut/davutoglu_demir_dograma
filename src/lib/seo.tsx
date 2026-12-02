import type { Metadata } from "next";
import {
  serviceGuides,
  type Article,
  type Project,
  type Service,
} from "@/data/content";
import { businessConfig, SITE_URL } from "@/data/business";

export const SITE_NAME = "Davutoğlu Demir Doğrama";
export const DEFAULT_DESCRIPTION =
  "Elazığ'da demir doğrama, özel ölçü metal imalat, bahçe kapısı, korkuluk, metal merdiven ve metal çatı çözümleri.";
export const DEFAULT_OG_IMAGE = "/brand/davutoglu-hero-background.png";

const typePaths = {
  services: "hizmetler",
  projects: "projeler",
  blog: "blog",
} as const;

export function absoluteUrl(path = "/") {
  return new URL(path, `${SITE_URL}/`).toString();
}

export function publicImageUrl(image: string) {
  return image.startsWith("http") ? image : absoluteUrl(image);
}

export function createMetadata({
  title,
  description,
  path,
  image = DEFAULT_OG_IMAGE,
  type = "website",
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: "website" | "article";
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      locale: "tr_TR",
      siteName: SITE_NAME,
      title,
      description,
      url: path,
      images: [{ url: image, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

export function detailMetadata(
  type: keyof typeof typePaths,
  item: Service | Project | Article,
): Metadata {
  const path = `/${typePaths[type]}/${item.slug}`;
  const description = "excerpt" in item ? item.excerpt : item.description;
  const title = type === "services" ? `${item.title} Elazığ` : item.title;
  return createMetadata({
    title,
    description,
    path,
    image: item.image,
    type: type === "blog" ? "article" : "website",
  });
}

export function breadcrumbs(
  parentName: string,
  parentPath: string,
  itemName: string,
  itemPath: string,
) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Ana Sayfa",
        item: absoluteUrl("/"),
      },
      {
        "@type": "ListItem",
        position: 2,
        name: parentName,
        item: absoluteUrl(parentPath),
      },
      {
        "@type": "ListItem",
        position: 3,
        name: itemName,
        item: absoluteUrl(itemPath),
      },
    ],
  };
}

export function faqSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

export function serviceSchema(item: Service) {
  const path = `/hizmetler/${item.slug}`;
  const faqs = [...item.faqs, ...(serviceGuides[item.slug]?.extraFaqs || [])];
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${absoluteUrl(path)}#service`,
        name: item.title,
        description: item.description,
        image: publicImageUrl(item.image),
        url: absoluteUrl(path),
        areaServed: businessConfig.serviceAreas.map((name) => ({
          "@type": "AdministrativeArea",
          name,
        })),
        provider: { "@id": `${SITE_URL}/#business` },
      },
      breadcrumbs("Hizmetler", "/hizmetler", item.title, path),
      faqSchema(faqs),
    ],
  };
}

export function projectSchema(item: Project) {
  const path = `/projeler/${item.slug}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        "@id": `${absoluteUrl(path)}#project`,
        name: item.title,
        description: item.description,
        image: publicImageUrl(item.image),
        url: absoluteUrl(path),
        creator: { "@id": `${SITE_URL}/#business` },
        ...(item.location
          ? { contentLocation: { "@type": "Place", name: item.location } }
          : {}),
      },
      breadcrumbs("Projeler", "/projeler", item.title, path),
    ],
  };
}

export function articleSchema(item: Article) {
  const path = `/blog/${item.slug}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${absoluteUrl(path)}#article`,
        headline: item.title,
        description: item.excerpt,
        image: publicImageUrl(item.image),
        url: absoluteUrl(path),
        mainEntityOfPage: absoluteUrl(path),
        author: { "@id": `${SITE_URL}/#business` },
        publisher: { "@id": `${SITE_URL}/#business` },
      },
      breadcrumbs("Blog", "/blog", item.title, path),
      faqSchema(item.faqs),
    ],
  };
}

export const siteSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "HomeAndConstructionBusiness"],
      "@id": `${SITE_URL}/#business`,
      name: businessConfig.businessName,
      description: businessConfig.description,
      url: SITE_URL,
      telephone: "+905431274323",
      foundingDate: businessConfig.foundingYear,
      employee: {
        "@type": "Person",
        name: businessConfig.representative,
        jobTitle: "İşletme Yetkilisi",
      },
      logo: publicImageUrl("/brand/davutoglu-logo.png"),
      image: publicImageUrl(DEFAULT_OG_IMAGE),
      address: {
        "@type": "PostalAddress",
        streetAddress: "Şehit Abdullah Yıldırım Caddesi No:47/11",
        addressLocality: "Akçakiraz",
        addressRegion: "Elazığ",
        postalCode: "23090",
        addressCountry: "TR",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: businessConfig.latitude,
        longitude: businessConfig.longitude,
      },
      hasMap: businessConfig.maps,
      areaServed: businessConfig.serviceAreas.map((name) => ({
        "@type": "AdministrativeArea",
        name,
      })),
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
          ],
          opens: "08:00",
          closes: "19:00",
        },
      ],
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+905431274323",
        contactType: "customer service",
        areaServed: "TR-23",
        availableLanguage: "Turkish",
      },
      knowsAbout: [
        "Demir doğrama",
        "Özel metal imalat",
        "Bahçe kapısı",
        "Metal merdiven",
        "Korkuluk sistemleri",
        "Metal çatı",
        "Endüstriyel metal ürünler",
      ],
      sameAs: [businessConfig.instagram, businessConfig.maps],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      inLanguage: "tr-TR",
      publisher: { "@id": `${SITE_URL}/#business` },
    },
  ],
};

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
