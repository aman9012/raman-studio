import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Removes the "X-Powered-By: Next.js" response header — no functional
  // benefit to broadcasting your framework to every visitor/scanner.
  poweredByHeader: false,

  images: {
    // Next already serves modern formats by default; being explicit here
    // just documents the intent and controls the priority order.
    formats: ["image/avif", "image/webp"],
  },

  async headers() {
    return [
      {
        // Applies to every route.
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
      {
        // Long-lived caching for the hero video and static images — they
        // don't change per-deploy in this project, so browsers/CDNs can
        // keep them around instead of re-fetching on every visit.
        source: "/(videos|images)/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
