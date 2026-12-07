import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  experimental: {
    // Deploy wipes .next before every build, so the build cache is never read;
    // writing it took 16+ min on the server.
    turbopackFileSystemCacheForBuild: false,
  },
};

export default nextConfig;
