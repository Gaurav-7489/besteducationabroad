import type { MetadataRoute } from "next";
import { SITE } from "@/lib/discovery/seo";
import { destinations, posts, universities } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "", "/find-out", "/for-students", "/destination", "/go-global", "/contact-us", "/blogs",
    ...destinations.map((d) => `/destination/${d.slug}`), ...universities.map((u) => `/universities/${u.slug}`), ...posts.map((p) => `/blogs/${p.slug}`),
  ].map((path) => ({ url: `${SITE}${path}` }));
}
