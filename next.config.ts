import type { NextConfig } from "next";

const isCloudflarePagesBuild = process.env.CLOUDFLARE_PAGES === "1";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: !isCloudflarePagesBuild,
  partialPrefetching: !isCloudflarePagesBuild,
  ...(isCloudflarePagesBuild && {
    output: "export",
    images: {
      unoptimized: true,
    },
  }),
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
