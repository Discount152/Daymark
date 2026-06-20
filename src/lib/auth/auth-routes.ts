import { safeCallbackUrl } from "./safe-callback-url";

export const SIGN_IN_PATH = "/sign-in";
export const CREATE_ACCOUNT_PATH = "/create-account";
export const SIGN_IN_PASSWORD_PATH = "/sign-in/password";
export const CREATE_ACCOUNT_CHECK_EMAIL_PATH = "/create-account/check-email";
export const CREATE_ACCOUNT_CREATE_PASSWORD_PATH =
  "/create-account/create-password";
export const CREATE_ACCOUNT_PROFILE_PATH = "/create-account/profile";

/** Legacy signup paths — kept working for old links and bookmarks. */
export const LEGACY_SIGN_IN_CHECK_EMAIL_PATH = "/sign-in/check-email";
export const LEGACY_SIGN_IN_CREATE_PASSWORD_PATH = "/sign-in/create-password";
export const LEGACY_SIGN_IN_PROFILE_PATH = "/sign-in/profile";

export function isNewSiteCallback(callbackUrl: string): boolean {
  const path = safeCallbackUrl(callbackUrl);
  return path === "/app/sites/new" || path.startsWith("/app/sites/new?");
}

export function authEntryPathForCallback(
  callbackUrl: string,
): typeof SIGN_IN_PATH | typeof CREATE_ACCOUNT_PATH {
  return isNewSiteCallback(callbackUrl)
    ? CREATE_ACCOUNT_PATH
    : SIGN_IN_PATH;
}

export function profileSetupPath(): string {
  return CREATE_ACCOUNT_PROFILE_PATH;
}

export function signInPasswordPath(email: string): string {
  return `${SIGN_IN_PASSWORD_PATH}?email=${encodeURIComponent(email)}`;
}
