import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // No cacheComponents / partialPrefetching: with them on, notFound() in the
  // catch-all article route streams a soft 404 (HTTP 200). This site is
  // fully static content, and dynamicParams = false in [...slug] gives real
  // 404s for unknown slugs, which matters more for SEO.
  // No images.remotePatterns: every next/image source is local
  // (public/images/). The trailer poster is a plain img from
  // i.ytimg.com (see TrailerEmbed.tsx); the CSP below is what
  // allows it, not the image config.
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      {
        // Legacy URL verified 200 in v0.2.0; canonical is /missions/...
        source: "/guides/gta-6-mission-list",
        destination: "/missions/gta-6-mission-list",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "Content-Security-Policy",
            value:
              "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https://i.ytimg.com; font-src 'self'; connect-src 'self'; frame-src 'self' https://www.youtube-nocookie.com; frame-ancestors 'none'; base-uri 'self'; form-action 'self'",
          },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          { key: "X-Frame-Options", value: "DENY" },
        ],
      },
    ];
  },
};

export default nextConfig;
