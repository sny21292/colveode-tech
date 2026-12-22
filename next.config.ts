import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Hide the on-screen Next.js dev indicator (the floating "N" badge). Dev-only; no effect on production.
  devIndicators: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      // case study removed (the client’s site no longer exists)
      { source: "/work/habebe-lounge", destination: "/work", permanent: true },
      // service URLs of the previous site
      { source: "/services/blockchain", destination: "/services/blockchain-development", permanent: true },
      { source: "/services/website-development", destination: "/services/web-development", permanent: true },
      { source: "/services/custom-software", destination: "/services/custom-software-development", permanent: true },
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
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
