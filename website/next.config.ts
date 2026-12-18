import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
    ],
  },
  async redirects() {
    return [
      {
        // Legacy route: /gallery is preserved via redirect to the media center.
        source: "/gallery",
        destination: "/media",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
