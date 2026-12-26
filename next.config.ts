import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The old multi-page site is now one page; keep its links working.
  async redirects() {
    return [
      { source: "/concepts", destination: "/#work", permanent: true },
      { source: "/about", destination: "/#about", permanent: true },
      { source: "/contact", destination: "/#contact", permanent: true },
    ];
  },
};

export default nextConfig;
