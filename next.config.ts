import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // A self-contained server for the container image (Dockerfile).
  output: "standalone",
  // Spanish is the default language: "/" opens the Spanish site.
  async redirects() {
    return [{ source: "/", destination: "/es", permanent: false }];
  },
  cacheComponents: true,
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
