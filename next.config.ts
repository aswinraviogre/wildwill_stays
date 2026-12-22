import type { NextConfig } from "next";

const ICON_CACHE_HEADERS = [
  {
    key: "Cache-Control",
    value: "public, max-age=3600, must-revalidate",
  },
];

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "www.wildvillstays.com",
          },
        ],
        destination: "https://wildvillstays.com/:path*",
        permanent: true,
      },
      {
        source: "/resorts/mist-meadows",
        destination: "/resorts/geo-greens",
        permanent: true,
      },
      {
        source: "/resorts/crocolake-hut",
        destination: "/resorts/whispering-woods",
        permanent: true,
      },
      {
        source: "/resorts/crocolake-hut-resort",
        destination: "/resorts/whispering-woods",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      { source: "/favicon.ico", headers: ICON_CACHE_HEADERS },
      { source: "/favicon.svg", headers: ICON_CACHE_HEADERS },
      { source: "/favicon-48x48.png", headers: ICON_CACHE_HEADERS },
      { source: "/favicon-96x96.png", headers: ICON_CACHE_HEADERS },
      { source: "/favicon-192x192.png", headers: ICON_CACHE_HEADERS },
      { source: "/icon.png", headers: ICON_CACHE_HEADERS },
      { source: "/apple-touch-icon.png", headers: ICON_CACHE_HEADERS },
      { source: "/site.webmanifest", headers: ICON_CACHE_HEADERS },
    ];
  },
};

export default nextConfig;
