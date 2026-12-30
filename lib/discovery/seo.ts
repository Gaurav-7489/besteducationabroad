import type { Metadata } from "next";

export const SITE = "https://www.besteducationabroad.in";

export const pageMeta = (path: string, title: string, description: string, image?: string): Metadata => ({
  title, description, alternates: { canonical: path }, openGraph: { title, description, url: path, siteName: "Best Education Abroad", type: "website", locale: "en_IN", ...(image && { images: [image] }) },
});

export const breadcrumbs = (...items: [name: string, path: string][]) => ({
  "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: items.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: `${SITE}${path}` })),
});
