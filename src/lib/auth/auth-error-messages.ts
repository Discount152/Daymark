export type AuthErrorCode =
  | "verify"
  | "OAuthAccountNotLinked"
  | "Configuration"
  | "AccessDenied"
  | "Callback"
  | "Default";

export function resolveAuthErrorMessage(
  error: string | undefined,
): { code: AuthErrorCode; message: string } | null {
  if (!error) {
    return null;
  }

  switch (error) {
    case "verify":
      return {
        code: "verify",
        message:
          "That verification link expired or was already used. Enter your email to try again.",
      };
    case "OAuthAccountNotLinked":
      return {
        code: "OAuthAccountNotLinked",
        message:
          "This email already has a Daymark account with email and password. Sign in with email instead, or use a different Google account.",
      };
    case "Configuration":
      return {
        code: "Configuration",
        message:
          "Google sign-in could not be completed. Clear cookies for localhost and try again.",
      };
    case "AccessDenied":
      return {
        code: "AccessDenied",
        message: "Google sign-in was cancelled or denied.",
      };
    case "Callback":
      return {
        code: "Callback",
        message: "Google sign-in could not be completed. Please try again.",
      };
    default:
      return {
        code: "Default",
        message: "We couldn't sign you in. Please try again.",
      };
  }
}
