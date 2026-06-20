import { describe, expect, it } from "vitest";
import { isValidEmailFormat, normalizeEmail } from "@/lib/auth/normalize-email";

describe("normalizeEmail", () => {
  it("lowercases and trims", () => {
    expect(normalizeEmail("  User@Example.COM ")).toBe("user@example.com");
  });
});

describe("isValidEmailFormat", () => {
  it("accepts common emails", () => {
    expect(isValidEmailFormat("user@example.com")).toBe(true);
  });

  it("rejects invalid shapes", () => {
    expect(isValidEmailFormat("not-an-email")).toBe(false);
    expect(isValidEmailFormat("@example.com")).toBe(false);
  });
});
