"use client";

import { useMemo, useState } from "react";
import type {
  TemplateFilterGroup,
  TemplateFilterGroupId,
  TemplateGalleryItem,
} from "./template-gallery-utils";
import {
  filterTemplateGalleryItems,
  matchesTemplateGalleryFilters,
} from "./template-gallery-utils";
import { TemplateGalleryCard } from "./template-gallery-card";

type TemplateGalleryProps = {
  items: TemplateGalleryItem[];
  filterGroups: TemplateFilterGroup[];
};

const EMPTY_FILTERS: Record<TemplateFilterGroupId, string | null> = {
  "use-case": null,
  goal: null,
  style: null,
  "site-structure": null,
  "image-needs": null,
};

export function TemplateGallery({ items, filterGroups }: TemplateGalleryProps) {
  const [activeFilters, setActiveFilters] =
    useState<Record<TemplateFilterGroupId, string | null>>(EMPTY_FILTERS);

  const filteredItems = useMemo(
    () => filterTemplateGalleryItems(items, activeFilters),
    [items, activeFilters],
  );

  const hasActiveFilters = Object.values(activeFilters).some(Boolean);

  function toggleFilter(groupId: TemplateFilterGroupId, value: string) {
    setActiveFilters((current) => ({
      ...current,
      [groupId]: current[groupId] === value ? null : value,
    }));
  }

  function clearFilters() {
    setActiveFilters(EMPTY_FILTERS);
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(14rem,16rem)_minmax(0,1fr)] lg:gap-10">
      <aside
        aria-label="Template filters"
        className="space-y-6 rounded-2xl border border-border bg-muted/10 p-4 sm:p-5 lg:sticky lg:top-24 lg:self-start"
      >
        <div className="space-y-2">
          <h2 className="text-sm font-semibold text-foreground">
            Narrow templates
          </h2>
          <p className="text-xs leading-relaxed text-muted-foreground">
            Filter by use case, visitor goal, style, structure, and image needs.
            One choice per group; showroom pages own the next step.
          </p>
        </div>

        {filterGroups.map((group) => (
          <div key={group.id} className="space-y-2">
            <h3 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              {group.label}
            </h3>
            <div className="flex flex-wrap gap-2">
              {group.options.map((option) => {
                const isActive = activeFilters[group.id] === option.value;
                const isAvailable = items.some((item) =>
                  matchesTemplateGalleryFilters(item, {
                    ...EMPTY_FILTERS,
                    [group.id]: option.value,
                  }),
                );

                return (
                  <button
                    key={`${group.id}-${option.value}`}
                    type="button"
                    disabled={!isAvailable}
                    aria-pressed={isActive}
                    onClick={() => toggleFilter(group.id, option.value)}
                    className={`rounded-full border px-3 py-1 text-xs transition disabled:cursor-not-allowed disabled:opacity-40 ${
                      isActive
                        ? "border-foreground bg-foreground text-background"
                        : "border-border bg-background text-foreground hover:border-foreground/30"
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>
        ))}

        {hasActiveFilters ? (
          <button
            type="button"
            onClick={clearFilters}
            className="text-xs font-medium text-foreground underline underline-offset-4"
          >
            Clear filters
          </button>
        ) : null}
      </aside>

      <div className="space-y-4">
        <p className="text-sm text-muted-foreground">
          {filteredItems.length} template
          {filteredItems.length === 1 ? "" : "s"} — click a card to preview the
          direction in the showroom.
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
              No templates match these filters. Try clearing a filter group or
              browse all starter directions.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="mt-4 text-sm font-medium text-foreground underline underline-offset-4"
            >
              Clear filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
