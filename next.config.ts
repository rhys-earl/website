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
      { source: "/lists", destination: "/projects", permanent: true },
      { source: "/research", destination: "/projects", permanent: true },
      { source: "/blog", destination: "/projects", permanent: true },
      { source: "/experience", destination: "/about", permanent: true },
    ];
  },
};

export default nextConfig;
