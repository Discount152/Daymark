import { describe, expect, it } from "vitest";
import {
  hashPassword,
  verifyPassword,
} from "@/lib/auth/password";
import { validatePassword } from "@/lib/auth/password-policy";

describe("validatePassword", () => {
  it("requires length, capital letter, number, and symbol", () => {
    expect(validatePassword("short1!")).toEqual({
      ok: false,
      message: "Password must be at least 8 characters.",
    });
    expect(validatePassword("allletters")).toEqual({
      ok: false,
      message: "Password must contain at least one capital letter.",
    });
    expect(validatePassword("Validpass")).toEqual({
      ok: false,
      message: "Password must contain at least one number.",
    });
    expect(validatePassword("ValidPass1")).toEqual({
      ok: false,
      message: "Password must contain at least one symbol.",
    });
    expect(validatePassword("ValidPass1!")).toEqual({ ok: true });
  });
});

describe("hashPassword + verifyPassword", () => {
  it("hashes with Argon2id and verifies", async () => {
    const hash = await hashPassword("ValidPass1!");
    expect(hash).toContain("$argon2");
    await expect(verifyPassword("ValidPass1!", hash)).resolves.toBe(true);
    await expect(verifyPassword("WrongPass1!", hash)).resolves.toBe(false);
  });
});
