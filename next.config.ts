import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    qualities: [75, 90],
    remotePatterns: [{ protocol: "https", hostname: "i.ytimg.com" }],
  },
  async redirects() {
    // Old site linked blog posts under /other/<slug>; keep those links working.
    return [{ source: "/other/:slug", destination: "/blogs/:slug", permanent: true }];
  },
};

export default nextConfig;
