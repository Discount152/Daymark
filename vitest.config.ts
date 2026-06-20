import path from "node:path";
import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "node",
    include: ["src/**/*.test.ts"],
  },
  resolve: {
    alias: [
      { find: "@/auth", replacement: path.resolve(__dirname, "./auth.ts") },
      { find: "@", replacement: path.resolve(__dirname, "./src") },
    ],
  },
});
