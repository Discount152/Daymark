/**
 * @vitest-environment happy-dom
 *
 * CSS smoke test only — happy-dom does not perform full browser layout, and
 * injected styles may set overflow-x: hidden. Live 390px browser QA on `/`
 * (document width 375px, handoff panel in viewport) is the authoritative guard.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createElement } from "react";
import { createRoot } from "react-dom/client";
import { describe, expect, it } from "vitest";
import { HostingHandoffSection } from "@atlasfront/core/components/sections/product-marketing/hosting-handoff-section";

const testDir = path.dirname(fileURLToPath(import.meta.url));
const marketingCssPath = path.resolve(
  testDir,
  "../../../../../AtlasFront/src/styles/product-marketing-visual-system.css",
);

const hostingHandoffFixture = {
  kicker: "Ownership",
  title: "Your website files stay yours.",
  titleLines: ["Your website", "files stay yours."] as const,
  description:
    "You choose where the finished site goes next. Daymark does not host your final website.",
  packageFiles: [
    { name: "index.html", description: "page structure" },
    { name: "styles.css", description: "visual system" },
    { name: "assets/", description: "images and media" },
    { name: "handoff notes", description: "where to publish next" },
  ],
};

function mountHostingHandoff(viewportWidth: number) {
  document.head.replaceChildren();
  document.body.replaceChildren();

  const style = document.createElement("style");
  style.textContent = `
    :root {
      --foreground: oklch(20% 0.02 260);
      --background: oklch(99% 0.004 260);
      --font-display: Georgia, serif;
      --font-body: system-ui, sans-serif;
      --shadow-soft: 0 12px 28px rgb(28 42 61 / 0.1);
    }
    html, body {
      margin: 0;
      padding: 0;
      width: ${viewportWidth}px;
      overflow-x: hidden;
    }
    ${fs.readFileSync(marketingCssPath, "utf8")}
  `;
  document.head.appendChild(style);

  const shell = document.createElement("div");
  shell.style.width = `${viewportWidth}px`;
  document.body.appendChild(shell);

  const root = createRoot(shell);
  root.render(
    createElement(
      "div",
      {
        style: {
          width: "min(1180px, calc(100% - 2rem))",
          marginLeft: "auto",
          marginRight: "auto",
        },
      },
      createElement(HostingHandoffSection, {
        id: "hosting-handoff",
        ...hostingHandoffFixture,
      }),
    ),
  );

  return shell;
}

function widestElementRight(): number {
  let maxRight = 0;
  document.querySelectorAll("*").forEach((element) => {
    const rect = element.getBoundingClientRect();
    if (rect.width > 0) {
      maxRight = Math.max(maxRight, rect.right);
    }
  });
  return maxRight;
}

describe("homepage mobile overflow", () => {
  it("keeps the hosting handoff panel within a 390px viewport", () => {
    mountHostingHandoff(390);

    expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(390);
    expect(widestElementRight()).toBeLessThanOrEqual(390.5);
  });
});
