"use client";

import Link from "next/link";
import type { ComponentProps, MouseEvent } from "react";
import { useOptionalEditorDirtyNavigation } from "@/platform/editor/editing/editor-dirty-navigation-context";

type GuardedEditorLinkProps = ComponentProps<typeof Link>;

/**
 * Layout tree link that intercepts in-app navigation when persisted-editor
 * dirty-state guard is active. Modifier clicks (new tab) are not intercepted.
 */
export function GuardedEditorLink({
  href,
  onClick,
  ...props
}: GuardedEditorLinkProps) {
  const navigation = useOptionalEditorDirtyNavigation();

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (event.defaultPrevented) {
      return;
    }
    if (event.button !== 0) {
      return;
    }
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }
    if (!navigation?.shouldGuardNavigation) {
      return;
    }
    const targetHref = typeof href === "string" ? href : href.pathname ?? "";
    if (!targetHref) {
      return;
    }
    event.preventDefault();
    navigation.requestNavigation(targetHref);
  };

  return <Link href={href} onClick={handleClick} {...props} />;
}
