import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  reactCompiler: true,
  // Transpile the linked framework package's TypeScript source on demand.
  transpilePackages: ["@atlasfront/core"],
  // Root is the shared Frameworks dir so Turbopack can resolve the linked
  // @atlasfront/core package, which lives as a sibling at ../AtlasFront.
  turbopack: {
    root: path.resolve(__dirname, ".."),
  },
};

export default nextConfig;
