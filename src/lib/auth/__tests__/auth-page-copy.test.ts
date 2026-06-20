import { describe, expect, it } from "vitest";
import {
  createAccountPageCopy,
  signInPageCopy,
} from "@/lib/auth/auth-page-copy";
import { CREATE_ACCOUNT_PATH, SIGN_IN_PATH } from "@/lib/auth/auth-routes";
import { productMarketingHeaderCta } from "@/config/product-marketing-shell.config";
import { productHomeContent } from "@/content/pages/product-home.content";

describe("signInPageCopy", () => {
  it("uses returning-user headline and links to create account", () => {
    expect(signInPageCopy.title).toBe("Sign in to Daymark");
    expect(signInPageCopy.description).toContain("saved sites");
    expect(signInPageCopy.createAccountLink.href).toBe(CREATE_ACCOUNT_PATH);
    expect(signInPageCopy.createAccountLink.label).toContain("Create an account");
  });
});

describe("createAccountPageCopy", () => {
  it("uses new-user headline and links to sign in", () => {
    expect(createAccountPageCopy.title).toBe("Create your Daymark account");
    expect(createAccountPageCopy.description).toContain("Save your website setup");
    expect(createAccountPageCopy.signInLink.href).toBe(SIGN_IN_PATH);
    expect(createAccountPageCopy.signInLink.label).toContain("Sign in");
  });
});

describe("marketing CTAs", () => {
  it("routes create-your-site CTAs to create-account", () => {
    expect(productMarketingHeaderCta.href).toBe(CREATE_ACCOUNT_PATH);
    expect(productHomeContent.hero.primaryCta.href).toBe(CREATE_ACCOUNT_PATH);
    expect(productHomeContent.finalCta.primaryCta.href).toBe(CREATE_ACCOUNT_PATH);
  });
});
