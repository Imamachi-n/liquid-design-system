import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@liquid/ui", "@liquid/tokens"],
};

export default nextConfig;
