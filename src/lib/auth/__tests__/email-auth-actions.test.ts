import { beforeEach, describe, expect, it, vi } from "vitest";

const { mockRedirect } = vi.hoisted(() => ({
  mockRedirect: vi.fn((url: string) => {
    throw new Error(`REDIRECT:${url}`);
  }),
}));

vi.mock("next/navigation", () => ({
  redirect: mockRedirect,
}));

vi.mock("@/lib/auth/email-auth-flow", () => ({
  decideEmailAuthFlow: vi.fn(),
}));

vi.mock("@/lib/auth/tokens", () => ({
  createEmailAuthToken: vi.fn(),
  invalidateActiveTokensForEmail: vi.fn(),
}));

vi.mock("@/lib/auth/send-email", () => ({
  sendSignupVerificationEmail: vi.fn(),
  buildAuthLink: vi.fn(
    () => "http://localhost:3001/api/auth/email/verify-signup?token=dev",
  ),
}));

import { decideEmailAuthFlow } from "@/lib/auth/email-auth-flow";
import {
  submitEmailForCreateAccount,
  submitEmailForSignIn,
} from "@/app/actions/email-auth";

const mockedDecide = vi.mocked(decideEmailAuthFlow);

describe("submitEmailForSignIn", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("guides unknown emails toward create account", async () => {
    mockedDecide.mockResolvedValue({
      kind: "start_signup",
      email: "new@example.com",
    });

    const formData = new FormData();
    formData.set("email", "new@example.com");
    formData.set("callbackUrl", "/app");

    await expect(submitEmailForSignIn({}, formData)).resolves.toEqual({
      error:
        "No account found for this email. Create an account to get started.",
    });
  });

  it("redirects existing password accounts to password sign-in", async () => {
    mockedDecide.mockResolvedValue({
      kind: "password_sign_in",
      email: "user@example.com",
    });

    const formData = new FormData();
    formData.set("email", "user@example.com");
    formData.set("callbackUrl", "/app");

    await expect(submitEmailForSignIn({}, formData)).rejects.toThrow(
      "REDIRECT:/sign-in/password?email=user%40example.com&callbackUrl=%2Fapp",
    );
  });
});

describe("submitEmailForCreateAccount", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("redirects existing password accounts to sign-in password", async () => {
    mockedDecide.mockResolvedValue({
      kind: "password_sign_in",
      email: "user@example.com",
    });

    const formData = new FormData();
    formData.set("email", "user@example.com");
    formData.set(
      "callbackUrl",
      "/app/sites/new?template=service-business",
    );

    await expect(submitEmailForCreateAccount({}, formData)).rejects.toThrow(
      "REDIRECT:/sign-in/password?email=user%40example.com&callbackUrl=%2Fapp%2Fsites%2Fnew%3Ftemplate%3Dservice-business",
    );
  });

  it("returns google-only guidance without leaking extra details", async () => {
    mockedDecide.mockResolvedValue({
      kind: "google_only",
      email: "google@example.com",
    });

    const formData = new FormData();
    formData.set("email", "google@example.com");

    await expect(submitEmailForCreateAccount({}, formData)).resolves.toEqual({
      error:
        "This email uses Google sign-in. Continue with Google below, or use a different email.",
    });
  });
});
