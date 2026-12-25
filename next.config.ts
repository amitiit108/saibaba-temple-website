import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: { serverActions: { bodySizeLimit: "60mb" } },
  images: {
    formats: ["image/avif", "image/webp"]
  },
  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/about.html", destination: "/about", permanent: true },
      { source: "/department.html", has: [{ type: "query" as const, key: "d", value: "(?<slug>general-medicine|orthopaedics|gynaecology|general-surgery|ent|dental|ophthalmology|ayurvedic|laboratory|radiology)" }], destination: "/departments/:slug", permanent: true },
      { source: "/department.html", destination: "/departments", permanent: true },
    ];
  }
};

export default nextConfig;
