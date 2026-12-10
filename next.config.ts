import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  images: {remotePatterns: [{protocol:"https",hostname:"i.scdn.co",pathname:"/image/**"}]},
};

export default nextConfig;
