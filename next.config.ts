import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactStrictMode: true,  // ตรวจจับ warning การใช้ React
  swcMinify: true,        // ใช้ SWC build เร็วขึ้น
  images: {
    domains: ['example.com'], // ถ้าจะโหลดรูปจาก domain ภายนอก
  },
  experimental: {
    typedRoutes: true,    // ใช้ type-safe routes (ถ้าใช้ TS)
  },
};

export default nextConfig;
