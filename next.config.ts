import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Standalone pages kept as plain HTML in public/<name>/index.html, served at /<name>.
  rewrites() {
    return [{ source: "/snooker_practice", destination: "/snooker_practice/index.html" }];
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
