"use client";

import { useMemo, useState } from "react";
import type { TemplateBrowseFacetFilter, TemplateGalleryItem } from "./template-gallery-utils";
import {
  TEMPLATE_GALLERY_BROWSE_FILTERS,
  countTemplateGalleryItemsByBrowseFacet,
  filterTemplateGalleryItemsByBrowseFacet,
} from "./template-gallery-utils";
import { TemplateGalleryCard } from "./template-gallery-card";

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
    <div className="grid gap-8 lg:grid-cols-[minmax(14rem,16rem)_minmax(0,1fr)] lg:gap-10">
      <aside
        aria-label="Filter templates"
        className="space-y-3 rounded-2xl border border-border bg-muted/10 p-4 sm:p-5 lg:sticky lg:top-24 lg:self-start"
        role="group"
      >
        <div className="space-y-1">
          <h2 className="text-sm font-semibold text-foreground">Browse by</h2>
          <p className="text-xs leading-relaxed text-muted-foreground">
            Filter the gallery, then open a template showroom from any card.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 lg:flex-col lg:gap-1.5">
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
                aria-pressed={isActive}
                onClick={() => setActiveBrowseFilter(filter.id)}
                className={`inline-flex w-full items-center justify-between gap-3 rounded-xl border px-3 py-2.5 text-left text-sm transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground ${
                  isActive
                    ? "border-foreground bg-foreground text-background"
                    : "border-border bg-background text-foreground hover:border-foreground/30"
                }`}
              >
                <span>{filter.label}</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[11px] font-medium tabular-nums ${
                    isActive
                      ? "bg-background/15 text-background"
                      : "bg-muted/40 text-muted-foreground"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </aside>

      <div className="space-y-4">
        <p className="text-sm text-muted-foreground" aria-hidden>
          Click a card to preview the direction in its showroom.
        </p>

        <p className="sr-only" role="status" aria-live="polite">
          {statusMessage}
        </p>

        {filteredItems.length > 0 ? (
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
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
