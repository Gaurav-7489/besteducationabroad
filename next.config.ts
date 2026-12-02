import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Images in /public are already compressed WebP. Serving them straight from
    // the CDN avoids the on-demand optimiser's first-request delay and quota.
    unoptimized: true,
    remotePatterns: [{ protocol: "https", hostname: "i.ytimg.com" }],
  },
  async redirects() {
    // Old site linked blog posts under /other/<slug>; keep those links working.
    return [{ source: "/other/:slug", destination: "/blogs/:slug", permanent: true }];
  },
};

export default nextConfig;
