import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  compress: true,
  images: {
    unoptimized: true,
    formats: ["image/webp"],
    qualities: [75, 80, 85, 90, 100],
  },
  async redirects() {
    return [
      { source: "/download-vh777", destination: "/download", permanent: true },
      { source: "/vh777-register", destination: "/register", permanent: true },
      { source: "/vh777-login", destination: "/login", permanent: true },
      { source: "/deposit-money-in-vh777", destination: "/deposit", permanent: true },
      { source: "/withdraw-money-from-vh777", destination: "/withdraw", permanent: true },
    ];
  },
};

export default nextConfig;
