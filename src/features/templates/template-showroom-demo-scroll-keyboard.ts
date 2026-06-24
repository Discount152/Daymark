import type { KeyboardEvent as ReactKeyboardEvent } from "react";

const SCROLL_LINE_PX = 48;
const PAGE_SCROLL_RATIO = 0.9;

const HANDLED_SCROLL_KEYS = new Set([
  "ArrowDown",
  "ArrowUp",
  "PageDown",
  "PageUp",
  "Home",
  "End",
]);

export function shouldHandleGuidedDemoScrollKey(key: string): boolean {
  return HANDLED_SCROLL_KEYS.has(key);
}

export function applyGuidedDemoScrollKey(
  element: HTMLElement,
  key: string,
): boolean {
  if (!shouldHandleGuidedDemoScrollKey(key)) {
    return false;
  }

  const maxScroll = Math.max(0, element.scrollHeight - element.clientHeight);

  switch (key) {
    case "ArrowDown":
      element.scrollTop = Math.min(
        maxScroll,
        element.scrollTop + SCROLL_LINE_PX,
      );
      break;
    case "ArrowUp":
      element.scrollTop = Math.max(0, element.scrollTop - SCROLL_LINE_PX);
      break;
    case "PageDown":
      element.scrollTop = Math.min(
        maxScroll,
        element.scrollTop + Math.floor(element.clientHeight * PAGE_SCROLL_RATIO),
      );
      break;
    case "PageUp":
      element.scrollTop = Math.max(
        0,
        element.scrollTop - Math.floor(element.clientHeight * PAGE_SCROLL_RATIO),
      );
      break;
    case "Home":
      element.scrollTop = 0;
      break;
    case "End":
      element.scrollTop = maxScroll;
      break;
    default:
      return false;
  }

  return true;
}

export function handleGuidedDemoScrollKeyDown(
  event: ReactKeyboardEvent<HTMLElement>,
): void {
  if (applyGuidedDemoScrollKey(event.currentTarget, event.key)) {
    event.preventDefault();
  }
}
