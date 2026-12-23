import type { NextConfig } from "next";

// pictures never change under the same name, so browsers can keep them for a year
const KEEP = [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }];

const nextConfig: NextConfig = {
  async headers() {
    return [
      { source: "/:file(.+\\.(?:webp|png|jpg|jpeg|svg|woff2))", headers: KEEP },
      { source: "/featured/:file*", headers: KEEP },
    ];
  },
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
