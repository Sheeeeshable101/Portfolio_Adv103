import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async redirects() {
    return [
      { source: "/about", destination: "/#about", permanent: false },
      { source: "/skills", destination: "/#skills", permanent: false },
      { source: "/background", destination: "/#background", permanent: false },
      { source: "/visits", destination: "/#visits", permanent: false },
      { source: "/jairosoft", destination: "/#jairosoft", permanent: false },
      { source: "/buffet101", destination: "/#buffet101", permanent: false },
      { source: "/pldt", destination: "/#pldt", permanent: false },
      { source: "/certificate", destination: "/#certificate", permanent: false },
      { source: "/certificates", destination: "/#certificate", permanent: false },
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
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
