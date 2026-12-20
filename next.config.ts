import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Old page addresses from the previous site layout.
  async redirects() {
    return [
      { source: "/research", destination: "/lists", permanent: true },
      { source: "/blog", destination: "/lists", permanent: true },
      { source: "/experience", destination: "/about", permanent: true },
    ];
  },
};

export default nextConfig;
