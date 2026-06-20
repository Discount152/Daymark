import { beforeEach, describe, expect, it, vi } from "vitest";
import { decideEmailAuthFlow } from "@/lib/auth/email-auth-flow";

vi.mock("@/lib/prisma", () => ({
  prisma: {
    user: {
      findUnique: vi.fn(),
    },
  },
}));

import { prisma } from "@/lib/prisma";

const mockedFindUnique = vi.mocked(prisma.user.findUnique);

describe("decideEmailAuthFlow", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("returns invalid_email for bad input", async () => {
    await expect(decideEmailAuthFlow("not-email")).resolves.toEqual({
      kind: "invalid_email",
    });
  });

  it("routes existing password accounts to password sign-in", async () => {
    mockedFindUnique.mockResolvedValue({
      id: "u1",
      passwordCredential: { id: "pc1" },
      accounts: [],
    } as never);

    await expect(decideEmailAuthFlow("user@example.com")).resolves.toEqual({
      kind: "password_sign_in",
      email: "user@example.com",
    });
  });

  it("routes google-only accounts separately", async () => {
    mockedFindUnique.mockResolvedValue({
      id: "u1",
      passwordCredential: null,
      accounts: [{ provider: "google" }],
    } as never);

    await expect(decideEmailAuthFlow("user@example.com")).resolves.toEqual({
      kind: "google_only",
      email: "user@example.com",
    });
  });

  it("starts signup for unknown emails", async () => {
    mockedFindUnique.mockResolvedValue(null);

    await expect(decideEmailAuthFlow("new@example.com")).resolves.toEqual({
      kind: "start_signup",
      email: "new@example.com",
    });
  });
});
