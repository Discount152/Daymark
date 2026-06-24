"use client";

import { useMemo, useState } from "react";
import type { TemplateBrowseFacetFilter, TemplateGalleryItem } from "./template-gallery-utils";
import {
  TEMPLATE_GALLERY_BROWSE_FILTERS,
  countTemplateGalleryItemsByBrowseFacet,
  filterTemplateGalleryItemsByBrowseFacet,
} from "./template-gallery-utils";
import { TemplateGalleryCard } from "./template-gallery-card";
import styles from "./template-gallery.module.css";

type TemplateGalleryProps = {
  items: TemplateGalleryItem[];
};

export function TemplateGallery({ items }: TemplateGalleryProps) {
  const [activeBrowseFilter, setActiveBrowseFilter] =
    useState<TemplateBrowseFacetFilter>("all");

  const filteredItems = useMemo(
    () => filterTemplateGalleryItemsByBrowseFacet(items, activeBrowseFilter),
    [items, activeBrowseFilter],
  );

  const statusMessage = `${filteredItems.length} template${
    filteredItems.length === 1 ? "" : "s"
  } shown`;

  return (
    <div className={styles.gallery}>
      <div
        className={styles.filterRail}
        role="group"
        aria-label="Filter templates"
      >
        <p className={styles.railTitle}>Browse by</p>
        {TEMPLATE_GALLERY_BROWSE_FILTERS.map((filter) => {
          const count = countTemplateGalleryItemsByBrowseFacet(
            items,
            filter.id,
          );
          const isActive = activeBrowseFilter === filter.id;

          return (
            <button
              key={filter.id}
              type="button"
              className={styles.filterBtn}
              aria-pressed={isActive}
              onClick={() => setActiveBrowseFilter(filter.id)}
            >
              <span>{filter.label}</span>
              <span className={styles.filterCount}>{count}</span>
            </button>
          );
        })}
      </div>

      <div className={styles.galleryMain}>
        <p className="sr-only" role="status" aria-live="polite">
          {statusMessage}
        </p>

        {filteredItems.length > 0 ? (
          <div
            className={`${styles.galleryGrid} ${
              filteredItems.length <= 2 ? styles.galleryGridTwoUp : ""
            }`}
          >
            {filteredItems.map((item) => (
              <TemplateGalleryCard key={item.slug} item={item} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-border bg-muted/10 p-8 text-center">
            <p className="text-sm text-muted-foreground">
              No templates match this filter. Try another browse group.
            </p>
            <button
              type="button"
              onClick={() => setActiveBrowseFilter("all")}
              className="mt-4 text-sm font-medium text-foreground underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
            >
              Show all templates
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
