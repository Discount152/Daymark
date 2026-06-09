import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  // Pin the workspace root so Turbopack ignores stray lockfiles higher up the tree.
  turbopack: {
    root: __dirname,
  },
};

export default nextConfig;
