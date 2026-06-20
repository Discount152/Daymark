import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  consumeEmailAuthToken,
  createEmailAuthToken,
  generateRawToken,
  hashToken,
  TOKEN_TTL_MS,
} from "@/lib/auth/tokens";

vi.mock("@/lib/prisma", () => ({
  prisma: {
    emailAuthToken: {
      findFirst: vi.fn(),
      create: vi.fn(),
      findUnique: vi.fn(),
      update: vi.fn(),
    },
  },
}));

import { prisma } from "@/lib/prisma";

const mockedPrisma = vi.mocked(prisma.emailAuthToken);

describe("token helpers", () => {
  it("hashes tokens deterministically", () => {
    const raw = "example-token";
    expect(hashToken(raw)).toHaveLength(64);
    expect(hashToken(raw)).toBe(hashToken(raw));
  });

  it("generates unique raw tokens", () => {
    expect(generateRawToken()).not.toBe(generateRawToken());
  });
});

describe("createEmailAuthToken", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("creates hashed signup tokens with expiry", async () => {
    mockedPrisma.findFirst.mockResolvedValue(null);
    mockedPrisma.create.mockResolvedValue({} as never);

    const result = await createEmailAuthToken({
      email: "User@Example.com",
      purpose: "SIGNUP_VERIFY",
      callbackUrl: "/app/sites/new?template=service-business",
    });

    expect(result.rawToken.length).toBeGreaterThan(20);
    expect(
      result.expiresAt.getTime() - Date.now(),
    ).toBeLessThanOrEqual(TOKEN_TTL_MS.SIGNUP_VERIFY);
    expect(mockedPrisma.create).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({
          email: "user@example.com",
          purpose: "SIGNUP_VERIFY",
          callbackUrl: "/app/sites/new?template=service-business",
          tokenHash: hashToken(result.rawToken),
        }),
      }),
    );
  });

  it("blocks resends during cooldown", async () => {
    mockedPrisma.findFirst.mockResolvedValue({ id: "recent" } as never);

    await expect(
      createEmailAuthToken({
        email: "user@example.com",
        purpose: "PASSWORD_RESET",
        callbackUrl: "/app",
      }),
    ).rejects.toThrow("RESEND_COOLDOWN");
  });
});

describe("consumeEmailAuthToken", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("consumes valid tokens once", async () => {
    const raw = generateRawToken();
    mockedPrisma.findUnique.mockResolvedValue({
      id: "token-1",
      email: "user@example.com",
      purpose: "PASSWORD_RESET",
      callbackUrl: "/app",
      expiresAt: new Date(Date.now() + 60_000),
      consumedAt: null,
    } as never);
    mockedPrisma.update.mockResolvedValue({} as never);

    const consumed = await consumeEmailAuthToken(raw, "PASSWORD_RESET");
    expect(consumed?.email).toBe("user@example.com");
    expect(mockedPrisma.update).toHaveBeenCalled();
  });

  it("rejects expired or wrong-purpose tokens", async () => {
    mockedPrisma.findUnique.mockResolvedValue({
      id: "token-1",
      email: "user@example.com",
      purpose: "SIGNUP_VERIFY",
      callbackUrl: "/app",
      expiresAt: new Date(Date.now() - 1),
      consumedAt: null,
    } as never);

    await expect(
      consumeEmailAuthToken(generateRawToken(), "PASSWORD_RESET"),
    ).resolves.toBeNull();
  });
});
