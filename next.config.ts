import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/profile", destination: "/about", permanent: true },
      { source: "/testimonial", destination: "/about", permanent: true },
    ];
  },
  experimental: {
    useLightningcss: true,
    lightningCssFeatures: {
      // PDS uses light-dark(); excluding avoids a broken lightningcss polyfill
      exclude: ["light-dark"],
    },
  },
};

export default nextConfig;
