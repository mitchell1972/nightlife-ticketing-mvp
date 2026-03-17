import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  basePath: '/nightlife-ticketing-mvp',
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
