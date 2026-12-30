import type { MetadataRoute } from "next";
import { guides } from "@/lib/discovery/data/guides";
import { SITE } from "@/lib/discovery/seo";
import { posts, universities } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const tools = ["universities", "destinations", "courses", "eligibility", "budget", "scholarships", "compare", "roadmap"];
  return [
    "", "/find-out", "/for-students", "/destination", "/go-global", "/contact-us", "/blogs",
    ...tools.map((t) => `/find-out/${t}`), ...guides.map((g) => `/find-out/destinations/${g.destination}`), ...universities.map((u) => `/universities/${u.slug}`), ...posts.map((p) => `/blogs/${p.slug}`),
  ].map((path) => ({ url: `${SITE}${path}` }));
}
