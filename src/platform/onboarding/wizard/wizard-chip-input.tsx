"use client";

import { Button } from "@atlasfront/core/components/ui/button";
import { Input } from "@atlasfront/core/components/ui/input";

export type WizardChipInputProps = {
  items: string[];
  draft: string;
  onDraftChange: (value: string) => void;
  onAdd: (rawInput: string) => void;
  onRemove: (value: string) => void;
  maxItems: number;
  maxEntryLength: number;
  placeholder: string;
  ariaLabel: string;
  notice: string | null;
};

export function WizardChipInput({
  items,
  draft,
  onDraftChange,
  onAdd,
  onRemove,
  maxItems,
  maxEntryLength,
  placeholder,
  ariaLabel,
  notice,
}: WizardChipInputProps) {
  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        <Input
          value={draft}
          maxLength={maxEntryLength * 8}
          placeholder={placeholder}
          aria-label={ariaLabel}
          onChange={(event) => onDraftChange(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              event.preventDefault();
              onAdd(draft);
            }
          }}
        />
        <Button
          type="button"
          variant="outline"
          onClick={() => onAdd(draft)}
          disabled={draft.trim().length === 0 || items.length >= maxItems}
        >
          Add
        </Button>
      </div>
      <p className="text-xs text-muted-foreground">
        {items.length} of {maxItems} added.
        {notice ? (
          <span className="ml-2 text-amber-700">{notice}</span>
        ) : null}
      </p>
      {items.length > 0 ? (
        <ul className="flex flex-wrap gap-2">
          {items.map((item) => (
            <li key={item}>
              <button
                type="button"
                onClick={() => onRemove(item)}
                className="inline-flex items-center gap-1 rounded-full border border-border bg-surface-muted/30 px-3 py-1 text-xs text-foreground hover:border-primary/50"
                aria-label={`Remove ${item}`}
              >
                {item}
                <span aria-hidden="true" className="text-muted-foreground">
                  ×
                </span>
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

/** Shared chip-list add logic for offerings and specialties. */
export function addChipEntries(
  rawInput: string,
  current: readonly string[],
  maxItems: number,
  maxEntryLength: number,
): {
  next: string[];
  notice: string | null;
} {
  const candidates = rawInput
    .split(",")
    .map((value) => value.trim().slice(0, maxEntryLength))
    .filter((value) => value.length > 0);
  if (candidates.length === 0) {
    return { next: [...current], notice: null };
  }

  const next = [...current];
  let duplicates = 0;
  let capped = false;
  for (const candidate of candidates) {
    if (next.length >= maxItems) {
      capped = true;
      break;
    }
    if (next.some((item) => item.toLowerCase() === candidate.toLowerCase())) {
      duplicates += 1;
      continue;
    }
    next.push(candidate);
  }

  const notes: string[] = [];
  if (duplicates > 0) {
    notes.push(`${duplicates} duplicate${duplicates > 1 ? "s" : ""} skipped`);
  }
  if (capped) {
    notes.push(`limit of ${maxItems} reached`);
  }

  return {
    next,
    notice: notes.length > 0 ? notes.join(" · ") : null,
  };
}
