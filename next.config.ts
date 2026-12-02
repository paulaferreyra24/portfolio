import type { NextConfig } from "next";

const nextConfig: NextConfig = {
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
