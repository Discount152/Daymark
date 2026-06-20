import { describe, expect, it } from "vitest";
import {
  appendCallbackUrl,
  safeCallbackUrl,
} from "@/lib/auth/safe-callback-url";

describe("safeCallbackUrl", () => {
  it("returns fallback for missing values", () => {
    expect(safeCallbackUrl(undefined)).toBe("/app");
    expect(safeCallbackUrl(null, "/templates")).toBe("/templates");
  });

  it("allows same-site relative paths", () => {
    expect(safeCallbackUrl("/app/sites/new?template=service-business")).toBe(
      "/app/sites/new?template=service-business",
    );
  });

  it("rejects open redirects", () => {
    expect(safeCallbackUrl("//evil.example/phish")).toBe("/app");
    expect(safeCallbackUrl("https://evil.example")).toBe("/app");
    expect(safeCallbackUrl("/\\evil")).toBe("/app");
  });

  it("preserves template query through appendCallbackUrl", () => {
    const path = appendCallbackUrl(
      "/sign-in",
      "/app/sites/new?template=service-business",
    );
    expect(path).toContain("callbackUrl=");
    expect(decodeURIComponent(path)).toContain(
      "/app/sites/new?template=service-business",
    );
  });
});

describe("appendCallbackUrl", () => {
  it("appends encoded callbackUrl", () => {
    expect(appendCallbackUrl("/sign-in/password", "/app")).toBe(
      "/sign-in/password?callbackUrl=%2Fapp",
    );
  });
});
