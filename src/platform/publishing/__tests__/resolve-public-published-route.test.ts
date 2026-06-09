import { createPublishedSnapshotPayload } from "@/platform/publishing/published-snapshot-payload";
import { buildPublicSitePagePath } from "@/platform/publishing/public-site-paths";
import {
  resolvePublicPublishedRouteFromSnapshot,
} from "@/platform/publishing/resolve-public-published-route";
import {
  getPublishedPageBySlug,
} from "@/platform/publishing/published-snapshot-payload";
import {
  createValidPageSchema,
  createValidSiteSchema,
  PAGE_HOME_ID,
  PAGE_SECOND_ID,
} from "@/platform/publishing/validation/__tests__/fixtures";
import { describe, expect, it } from "vitest";

describe("getPublishedPageBySlug", () => {
  it("resolves page by slug from snapshot payload", () => {
    const home = createValidPageSchema(PAGE_HOME_ID, { slug: "home" });
    const second = createValidPageSchema(PAGE_SECOND_ID, {
      slug: "about",
      title: "About",
    });
    const siteSchema = createValidSiteSchema([
      { id: home.id, title: home.title, slug: home.slug },
      { id: second.id, title: second.title, slug: second.slug },
    ]);
    const payload = createPublishedSnapshotPayload(siteSchema, [home, second]);

    expect(getPublishedPageBySlug(payload, "about")?.id).toBe(PAGE_SECOND_ID);
    expect(getPublishedPageBySlug(payload, "missing")).toBeNull();
  });
});

describe("buildPublicSitePagePath", () => {
  it("maps home page to site root and other pages to slug segment", () => {
    const home = createValidPageSchema(PAGE_HOME_ID, { slug: "home" });
    const second = createValidPageSchema(PAGE_SECOND_ID, { slug: "about" });

    expect(buildPublicSitePagePath("my-bakery", home, PAGE_HOME_ID)).toBe(
      "/sites/my-bakery",
    );
    expect(buildPublicSitePagePath("my-bakery", second, PAGE_HOME_ID)).toBe(
      "/sites/my-bakery/about",
    );
  });
});

describe("resolvePublicPublishedRouteFromSnapshot", () => {
  const home = createValidPageSchema(PAGE_HOME_ID, { slug: "home" });
  const second = createValidPageSchema(PAGE_SECOND_ID, {
    slug: "about",
    title: "About",
  });
  const siteSchema = createValidSiteSchema([
    { id: home.id, title: home.title, slug: home.slug },
    { id: second.id, title: second.title, slug: second.slug },
  ]);
  const payload = createPublishedSnapshotPayload(siteSchema, [home, second]);
  const publishedAt = new Date("2026-06-01T12:00:00.000Z");
  const snapshot = {
    publishedAt,
    siteSchema: payload.siteSchema,
    pageSchemas: payload.pageSchemas,
  };

  it("returns home page when page slug is omitted", () => {
    const result = resolvePublicPublishedRouteFromSnapshot(snapshot, "my-bakery");

    expect(result.status).toBe("ok");
    if (result.status === "ok") {
      expect(result.selectedPage.id).toBe(PAGE_HOME_ID);
      expect(result.siteSlug).toBe("my-bakery");
    }
  });

  it("returns non-home page by slug", () => {
    const result = resolvePublicPublishedRouteFromSnapshot(
      snapshot,
      "my-bakery",
      "about",
    );

    expect(result.status).toBe("ok");
    if (result.status === "ok") {
      expect(result.selectedPage.id).toBe(PAGE_SECOND_ID);
    }
  });

  it("returns not_found for unknown page slug", () => {
    const result = resolvePublicPublishedRouteFromSnapshot(
      snapshot,
      "my-bakery",
      "missing",
    );

    expect(result).toEqual({ status: "not_found" });
  });

  it("returns not_found for invalid snapshot JSON", () => {
    const result = resolvePublicPublishedRouteFromSnapshot(
      { publishedAt, siteSchema: {}, pageSchemas: null },
      "my-bakery",
    );

    expect(result).toEqual({ status: "not_found" });
  });
});
