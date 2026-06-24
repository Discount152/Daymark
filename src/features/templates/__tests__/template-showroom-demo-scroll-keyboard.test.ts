// @vitest-environment happy-dom

import { describe, expect, it } from "vitest";
import {
  applyGuidedDemoScrollKey,
  shouldHandleGuidedDemoScrollKey,
} from "../template-showroom-demo-scroll-keyboard";

function createScrollableRegion(height = 120, contentHeight = 600) {
  const container = document.createElement("div");
  container.tabIndex = 0;
  Object.defineProperty(container, "clientHeight", {
    configurable: true,
    value: height,
  });

  const content = document.createElement("div");
  content.style.height = `${contentHeight}px`;
  container.appendChild(content);

  Object.defineProperty(container, "scrollHeight", {
    configurable: true,
    get() {
      return contentHeight;
    },
  });

  let scrollTop = 0;
  Object.defineProperty(container, "scrollTop", {
    configurable: true,
    get() {
      return scrollTop;
    },
    set(value: number) {
      scrollTop = value;
    },
  });

  document.body.appendChild(container);
  return container;
}

describe("guided demo scroll keyboard", () => {
  it("recognizes scroll keys", () => {
    expect(shouldHandleGuidedDemoScrollKey("ArrowDown")).toBe(true);
    expect(shouldHandleGuidedDemoScrollKey("PageDown")).toBe(true);
    expect(shouldHandleGuidedDemoScrollKey("Home")).toBe(true);
    expect(shouldHandleGuidedDemoScrollKey("Tab")).toBe(false);
  });

  it("scrolls the region on ArrowDown and PageDown", () => {
    const container = createScrollableRegion();

    expect(applyGuidedDemoScrollKey(container, "ArrowDown")).toBe(true);
    expect(container.scrollTop).toBe(48);

    const beforePageDown = container.scrollTop;
    expect(applyGuidedDemoScrollKey(container, "PageDown")).toBe(true);
    expect(container.scrollTop).toBeGreaterThan(beforePageDown);
  });

  it("scrolls to top and bottom with Home and End", () => {
    const container = createScrollableRegion();
    applyGuidedDemoScrollKey(container, "End");
    expect(container.scrollTop).toBe(480);

    applyGuidedDemoScrollKey(container, "Home");
    expect(container.scrollTop).toBe(0);
  });

  it("changes region scrollTop without changing page scrollY", () => {
    window.scrollTo(0, 240);
    const pageScrollBefore = window.scrollY;
    const container = createScrollableRegion();

    expect(container.scrollTop).toBe(0);
    expect(applyGuidedDemoScrollKey(container, "PageDown")).toBe(true);
    expect(container.scrollTop).toBeGreaterThan(0);
    expect(window.scrollY).toBe(pageScrollBefore);
  });
});
