import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Animated page changes (browser View Transitions). Browsers without
  // support simply switch pages instantly.
  experimental: {
    viewTransition: true,
  },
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
