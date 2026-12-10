import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */

   images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",

      },
       {
        protocol: "https",
        hostname: "hsrtiles.in",

      },
     
      {
        protocol: "https",
        hostname: "r2imghtlak.mmtcdn.com",
        
      },
      {
        protocol: "https",
        hostname: "r2imghtlak.ibcdn.com",
        
      },
      {
        protocol: "https",
        hostname: "highlandhotel.in",
        pathname: "/**",
      },
    ],
    unoptimized: true,
  },
};

export default nextConfig;
