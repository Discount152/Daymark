import { describe, expect, it } from "vitest";
import { resolveAuthErrorMessage } from "@/lib/auth/auth-error-messages";

describe("resolveAuthErrorMessage", () => {
  it("returns null when no error is present", () => {
    expect(resolveAuthErrorMessage(undefined)).toBeNull();
  });

  it("explains OAuthAccountNotLinked clearly", () => {
    expect(resolveAuthErrorMessage("OAuthAccountNotLinked")).toEqual({
      code: "OAuthAccountNotLinked",
      message: expect.stringContaining("email and password"),
    });
  });

  it("explains Configuration errors from PKCE or auth setup", () => {
    expect(resolveAuthErrorMessage("Configuration")).toEqual({
      code: "Configuration",
      message: expect.stringContaining("Google sign-in"),
    });
  });
});
