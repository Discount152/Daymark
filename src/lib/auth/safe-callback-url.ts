export const DEFAULT_POST_AUTH_PATH = "/app";

/** Only allow same-site relative paths (guards against open redirects). */
export function safeCallbackUrl(
  raw: string | string[] | null | undefined,
  fallback: string = DEFAULT_POST_AUTH_PATH,
): string {
  const value = Array.isArray(raw) ? raw[0] : raw;
  if (!value) {
    return fallback;
  }

  const trimmed = value.trim();
  if (
    trimmed.startsWith("/") &&
    !trimmed.startsWith("//") &&
    !trimmed.includes("\\") &&
    !trimmed.includes("\0")
  ) {
    return trimmed;
  }

  return fallback;
}

export function appendCallbackUrl(path: string, callbackUrl: string): string {
  const separator = path.includes("?") ? "&" : "?";
  return `${path}${separator}callbackUrl=${encodeURIComponent(callbackUrl)}`;
}
