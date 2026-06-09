"use client";

import { Input } from "@atlasfront/core/components/ui/input";
import { Textarea } from "@atlasfront/core/components/ui/textarea";
import {
  EDITABLE_DRAFT_BANNER,
  EDITABLE_HERO_PANEL_NOTICE,
} from "@/platform/builder/editable-panel/editable-panel-copy";

export type EditableHeroSectionPanelProps = {
  sectionId: string;
  eyebrow: string;
  title: string;
  description: string;
  onEyebrowChange: (value: string) => void;
  onTitleChange: (value: string) => void;
  onDescriptionChange: (value: string) => void;
};

function FieldWarning({ message }: { message: string }) {
  return (
    <p className="mt-1 text-[10px] text-amber-700 dark:text-amber-400" role="status">
      {message}
    </p>
  );
}

/** Hero-only editable panel — local draft inputs, no save or persistence. */
export function EditableHeroSectionPanel({
  sectionId,
  eyebrow,
  title,
  description,
  onEyebrowChange,
  onTitleChange,
  onDescriptionChange,
}: EditableHeroSectionPanelProps) {
  const titleWarning = title.trim().length === 0 ? "Headline should not be empty." : null;
  const descriptionWarning =
    description.trim().length === 0 ? "Description should not be empty." : null;

  return (
    <article
      className="rounded-lg border border-primary ring-2 ring-primary/20 bg-background px-4 py-3"
      aria-labelledby={`editable-hero-panel-${sectionId}`}
      aria-current="true"
      data-editable-hero-panel="true"
    >
      <header className="space-y-2 border-b border-border pb-3">
        <p className="text-[10px] font-semibold uppercase text-primary">Selected ·</p>
        <h4
          id={`editable-hero-panel-${sectionId}`}
          className="text-sm font-semibold text-foreground"
        >
          Hero{" "}
          <span className="font-normal text-muted-foreground">(hero)</span>
        </h4>
        <p className="text-xs text-muted-foreground" role="status">
          {EDITABLE_HERO_PANEL_NOTICE}
        </p>
        <p className="text-[10px] text-muted-foreground">
          Section id: {sectionId} · Editable scaffold — eyebrow, headline, description only
        </p>
      </header>

      <p
        className="mt-3 rounded-md border border-dashed border-border bg-surface-muted/40 px-3 py-2 text-[10px] text-muted-foreground"
        role="status"
      >
        {EDITABLE_DRAFT_BANNER}
      </p>

      <div className="mt-4 space-y-4">
        <div>
          <label
            htmlFor={`hero-eyebrow-${sectionId}`}
            className="text-xs font-medium text-foreground"
          >
            Eyebrow
          </label>
          <Input
            id={`hero-eyebrow-${sectionId}`}
            value={eyebrow}
            onChange={(event) => onEyebrowChange(event.target.value)}
            placeholder="Short label above the headline (optional)"
          />
          <p className="mt-1 text-[10px] text-muted-foreground">
            Optional. Cleared eyebrow hides the label in preview.
          </p>
        </div>

        <div>
          <label
            htmlFor={`hero-title-${sectionId}`}
            className="text-xs font-medium text-foreground"
          >
            Headline
          </label>
          <Input
            id={`hero-title-${sectionId}`}
            value={title}
            onChange={(event) => onTitleChange(event.target.value)}
            placeholder="Main hero title"
            aria-describedby={
              titleWarning ? `hero-title-warning-${sectionId}` : undefined
            }
          />
          {titleWarning ? (
            <FieldWarning message={titleWarning} />
          ) : (
            <p className="mt-1 text-[10px] text-muted-foreground">Required for hero render.</p>
          )}
        </div>

        <div>
          <label
            htmlFor={`hero-description-${sectionId}`}
            className="text-xs font-medium text-foreground"
          >
            Description
          </label>
          <Textarea
            id={`hero-description-${sectionId}`}
            value={description}
            onChange={(event) => onDescriptionChange(event.target.value)}
            rows={4}
            placeholder="Supporting text below the headline"
            aria-describedby={
              descriptionWarning ? `hero-description-warning-${sectionId}` : undefined
            }
          />
          {descriptionWarning ? (
            <FieldWarning message={descriptionWarning} />
          ) : (
            <p className="mt-1 text-[10px] text-muted-foreground">Required for hero render.</p>
          )}
        </div>
      </div>
    </article>
  );
}
