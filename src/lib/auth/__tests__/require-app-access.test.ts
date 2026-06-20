import { beforeEach, describe, expect, it, vi } from "vitest";

const { mockRedirect } = vi.hoisted(() => ({
  mockRedirect: vi.fn((url: string) => {
    throw new Error(`REDIRECT:${url}`);
  }),
}));

vi.mock("next/navigation", () => ({
  redirect: mockRedirect,
}));

vi.mock("@/auth", () => ({
  auth: vi.fn(),
}));

vi.mock("@/lib/prisma", () => ({
  prisma: {
    user: {
      findUnique: vi.fn(),
    },
  },
}));

import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { requireAppAccess } from "@/lib/auth/require-app-access";

const mockedAuth = vi.mocked(auth);
const mockedFindUnique = vi.mocked(prisma.user.findUnique);

describe("requireAppAccess redirects", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("sends unauthenticated new-site visitors to create-account with callbackUrl", async () => {
    mockedAuth.mockResolvedValue(null as never);

    await expect(
      requireAppAccess("/app/sites/new?template=service-business"),
    ).rejects.toThrow(
      "REDIRECT:/create-account?callbackUrl=%2Fapp%2Fsites%2Fnew%3Ftemplate%3Dservice-business",
    );
  });

  it("sends unauthenticated app visitors to sign-in with callbackUrl", async () => {
    mockedAuth.mockResolvedValue(null as never);

    await expect(requireAppAccess("/app")).rejects.toThrow(
      "REDIRECT:/sign-in?callbackUrl=%2Fapp",
    );
  });

  it("sends incomplete email profiles to create-account profile", async () => {
    mockedAuth.mockResolvedValue({
      user: { id: "user-1", email: "user@example.com" },
    } as never);
    mockedFindUnique.mockResolvedValue({
      profileCompletedAt: null,
      passwordCredential: { id: "pc-1" },
    } as never);

    await expect(requireAppAccess("/app")).rejects.toThrow(
      "REDIRECT:/create-account/profile?callbackUrl=%2Fapp",
    );
  });
});
