import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["192.168.*.*", "10.*.*.*", "172.16.*.*", "localhost", "127.0.0.1"],
  cacheComponents: true,
  partialPrefetching: true,
  transpilePackages: ["three", "@react-three/fiber", "@react-three/drei"],
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "genpixel-portfolio.netlify.app",
          },
        ],
        destination: "https://genpixelteam.in/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
