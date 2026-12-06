import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      { source: "/research/dfu", destination: "/projects/dfu-assessment", permanent: true },
      { source: "/work/:slug", destination: "/projects/:slug", permanent: true },
      { source: "/leadership", destination: "/#about", permanent: true },
      { source: "/about", destination: "/#about", permanent: false },
      { source: "/hobbies", destination: "/#beliefs", permanent: false },
      { source: "/projects", destination: "/#projects", permanent: false },
    ];
  },
  turbopack: {
    root: __dirname,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
