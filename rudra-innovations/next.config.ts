import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // All images are local. No remotePatterns: an open "**" pattern would let
    // anyone use /_next/image as a free image proxy on our bandwidth.
    qualities: [75, 90],
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
