import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  // Hide the Next.js «N» dev-tools button (dev only; it cannot be restyled).
  devIndicators: false,
  experimental: {
    // Import uploads (.xlsx / .csv) up to 4 MB go through a Server Action; leave room for multipart overhead.
    serverActions: { bodySizeLimit: "4.2mb" },
  },
  partialPrefetching: true,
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
