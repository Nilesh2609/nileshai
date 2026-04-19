import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    useLightningcss: true,
    lightningCssFeatures: {
      // PDS uses light-dark(); excluding avoids a broken lightningcss polyfill
      exclude: ["light-dark"],
    },
  },
};

export default nextConfig;
