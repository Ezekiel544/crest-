import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "crestapp.ng" },
      { protocol: "https", hostname: "api.crestapp.ng" },
    ],
    formats: ["image/webp"],
    minimumCacheTTL: 60 * 60 * 24,
  },
};

export default nextConfig;
