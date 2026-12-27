import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  images: { formats: ["image/avif", "image/webp"] },
  async redirects() {
    return [
      // The refund policy lives at /refund-policy; keep the old path from 404ing.
      { source: "/refund", destination: "/refund-policy", permanent: true },
      // Checkout was replaced by an email request. Temporary (307), so browsers
      // don't remember it if online checkout ever returns at this address.
      { source: "/checkout", destination: "/request-setup", permanent: false },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
