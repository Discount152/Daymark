import type { AuthRouteSwitchLink } from "@atlasfront/core/components/auth/auth.types";

import { appendCallbackUrl } from "@/lib/auth/safe-callback-url";

export function buildAuthRouteSwitch(
  prompt: string,
  label: string,
  href: string,
  callbackUrl: string,
): AuthRouteSwitchLink {
  return {
    prompt,
    label,
    href: appendCallbackUrl(href, callbackUrl),
  };
}
