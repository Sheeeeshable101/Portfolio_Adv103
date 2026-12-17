import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async redirects() {
    return [
      { source: "/about", destination: "/#about", permanent: false },
      { source: "/jairosoft", destination: "/#jairosoft", permanent: false },
      { source: "/pldt", destination: "/#pldt", permanent: false },
      { source: "/certificate", destination: "/#certificate", permanent: false },
      { source: "/documents", destination: "/#documents", permanent: false },
      { source: "/contact", destination: "/#contact", permanent: false },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
};

export default nextConfig;
