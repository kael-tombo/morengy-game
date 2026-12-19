import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The old gallery route moved when the site was rebuilt.
  async redirects() {
    return [{ source: "/gallery", destination: "/media", permanent: true }];
  },
};

export default nextConfig;
