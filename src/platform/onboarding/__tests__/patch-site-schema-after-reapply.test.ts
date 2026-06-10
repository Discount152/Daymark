import { describe, expect, it } from "vitest";

import { patchSiteSchemaAfterReapply } from "@/platform/onboarding/patch-site-schema-after-reapply";
import type { SiteSchema } from "@/platform/schema/site-schema";

const baseSite: SiteSchema = {
  id: "site-1",
  name: "Old Name",
  homePageId: "page-home",
  pages: [{ id: "page-home", title: "Home", slug: "home", sections: [] }],
  metadata: { title: "Old Name", description: "Keep me" },
};

describe("patchSiteSchemaAfterReapply", () => {
  it("updates name and metadata title without touching other fields", () => {
    const patched = patchSiteSchemaAfterReapply(baseSite, "New Name");
    expect(patched.name).toBe("New Name");
    expect(patched.metadata?.title).toBe("New Name");
    expect(patched.metadata?.description).toBe("Keep me");
    expect(patched.homePageId).toBe("page-home");
    expect(patched.pages[0].id).toBe("page-home");
  });

  it("adds metadata when missing", () => {
    const site: SiteSchema = { ...baseSite, metadata: undefined };
    const patched = patchSiteSchemaAfterReapply(site, "Renamed");
    expect(patched.metadata?.title).toBe("Renamed");
  });
});
