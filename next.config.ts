import type { NextConfig } from "next";

/**
 * Content Security Policy: only the services the site actually uses.
 * - Google Translate (language switcher): translate.google.com / *.googleapis.com / gstatic
 * - YouTube (lite embeds): youtube-nocookie.com frames, i.ytimg.com thumbnails
 * - Google Maps (contact page): google.com/maps frame
 * 'unsafe-inline' for scripts is required by Next.js' inline bootstrapping and the
 * pre-paint intro script; everything else is locked to these origins.
 */
const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://translate.google.com https://translate.googleapis.com https://translate-pa.googleapis.com https://www.gstatic.com",
  "style-src 'self' 'unsafe-inline' https://www.gstatic.com https://translate.googleapis.com",
  "img-src 'self' data: blob: https://*.public.blob.vercel-storage.com https://i.ytimg.com https://www.gstatic.com https://www.google.com https://translate.google.com https://translate.googleapis.com https://fonts.gstatic.com",
  "font-src 'self' data: https://fonts.gstatic.com",
  "connect-src 'self' https://translate.googleapis.com https://translate-pa.googleapis.com https://translate.google.com",
  "frame-src 'self' https://www.youtube-nocookie.com https://www.google.com https://maps.google.com https://translate.google.com",
  "media-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(self), geolocation=(), payment=(), usb=(), interest-cohort=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    // Images in /public are already compressed WebP. Serving them straight from
    // the CDN avoids the on-demand optimiser's first-request delay and quota.
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "i.ytimg.com" },
      { protocol: "https", hostname: "*.public.blob.vercel-storage.com" },
    ],
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  async redirects() {
    // Old site linked blog posts under /other/<slug>; keep those links working.
    return [{ source: "/other/:slug", destination: "/blogs/:slug", permanent: true }];
  },
};

export default nextConfig;
