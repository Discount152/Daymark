import { describe, expect, it } from "vitest";
import {
  CREATE_ACCOUNT_PATH,
  SIGN_IN_PATH,
  authEntryPathForCallback,
  isNewSiteCallback,
  profileSetupPath,
} from "@/lib/auth/auth-routes";

describe("auth-routes", () => {
  it("treats new-site wizard paths as create-account entry", () => {
    expect(isNewSiteCallback("/app/sites/new")).toBe(true);
    expect(isNewSiteCallback("/app/sites/new?template=service-business")).toBe(
      true,
    );
    expect(authEntryPathForCallback("/app/sites/new?template=service-business")).toBe(
      CREATE_ACCOUNT_PATH,
    );
  });

  it("treats existing app routes as sign-in entry", () => {
    expect(isNewSiteCallback("/app")).toBe(false);
    expect(isNewSiteCallback("/app/sites/site-1/editor")).toBe(false);
    expect(authEntryPathForCallback("/app")).toBe(SIGN_IN_PATH);
    expect(authEntryPathForCallback("/app/sites/site-1/editor")).toBe(
      SIGN_IN_PATH,
    );
  });

  it("uses create-account profile path for onboarding gate", () => {
    expect(profileSetupPath()).toBe("/create-account/profile");
  });
});
