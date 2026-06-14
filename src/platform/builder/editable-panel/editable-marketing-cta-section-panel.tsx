"use client";

import { Input } from "@atlasfront/core/components/ui/input";
import { Textarea } from "@atlasfront/core/components/ui/textarea";
import {
  EDITABLE_DRAFT_BANNER,
  EDITABLE_MARKETING_CTA_PANEL_NOTICE,
} from "@/platform/builder/editable-panel/editable-panel-copy";
import {
  isValidMarketingCtaHref,
  secondaryCtaPairingIssue,
  type MarketingCtaLayout,
} from "@/platform/editor/editing/update-marketing-cta-section";

export type EditableMarketingCtaSectionPanelProps = {
  sectionId: string;
  title: string;
  body: string;
  ctaLabel: string;
  ctaHref: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
  layout: MarketingCtaLayout;
  onTitleChange: (value: string) => void;
  onBodyChange: (value: string) => void;
  onCtaLabelChange: (value: string) => void;
  onCtaHrefChange: (value: string) => void;
  onSecondaryCtaLabelChange: (value: string) => void;
  onSecondaryCtaHrefChange: (value: string) => void;
  onLayoutChange: (value: MarketingCtaLayout) => void;
};

function FieldWarning({ message }: { message: string }) {
  return (
    <p className="mt-1 text-[10px] text-amber-700 dark:text-amber-400" role="status">
      {message}
    </p>
  );
}

/** Marketing-CTA editable panel — local draft inputs; parent handles Save draft. */
export function EditableMarketingCtaSectionPanel({
  sectionId,
  title,
  body,
  ctaLabel,
  ctaHref,
  secondaryCtaLabel,
  secondaryCtaHref,
  layout,
  onTitleChange,
  onBodyChange,
  onCtaLabelChange,
  onCtaHrefChange,
  onSecondaryCtaLabelChange,
  onSecondaryCtaHrefChange,
  onLayoutChange,
}: EditableMarketingCtaSectionPanelProps) {
  const titleWarning = title.trim().length === 0 ? "Heading should not be empty." : null;
  const bodyWarning = body.trim().length === 0 ? "Body text should not be empty." : null;
  const ctaLabelWarning =
    ctaLabel.trim().length === 0 ? "Primary button label should not be empty." : null;
  const ctaHrefWarning =
    ctaHref.trim().length === 0
      ? "Primary button link should not be empty."
      : !isValidMarketingCtaHref(ctaHref)
        ? "Use a path like /contact or a full https:// link."
        : null;
  const secondaryWarning = secondaryCtaPairingIssue(
    secondaryCtaLabel,
    secondaryCtaHref,
  );

  return (
    <article
      className="rounded-lg border border-primary ring-2 ring-primary/20 bg-background px-4 py-3"
      aria-labelledby={`editable-marketing-cta-panel-${sectionId}`}
      aria-current="true"
      data-editable-marketing-cta-panel="true"
    >
      <header className="space-y-2 border-b border-border pb-3">
        <p className="text-[10px] font-semibold uppercase text-primary">Selected ·</p>
        <h4
          id={`editable-marketing-cta-panel-${sectionId}`}
          className="text-sm font-semibold text-foreground"
        >
          Call to action{" "}
          <span className="font-normal text-muted-foreground">(marketing-cta)</span>
        </h4>
        <p className="text-xs text-muted-foreground" role="status">
          {EDITABLE_MARKETING_CTA_PANEL_NOTICE}
        </p>
        <p className="text-[10px] text-muted-foreground">
          Point buttons to how visitors actually reach you — a phone link, email, form
          page, or external scheduler. Contact delivery is not configured automatically.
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
            htmlFor={`cta-title-${sectionId}`}
            className="text-xs font-medium text-foreground"
          >
            Heading
          </label>
          <Input
            id={`cta-title-${sectionId}`}
            value={title}
            onChange={(event) => onTitleChange(event.target.value)}
            placeholder="Section heading"
          />
          {titleWarning ? <FieldWarning message={titleWarning} /> : null}
        </div>

        <div>
          <label
            htmlFor={`cta-body-${sectionId}`}
            className="text-xs font-medium text-foreground"
          >
            Body text
          </label>
          <Textarea
            id={`cta-body-${sectionId}`}
            value={body}
            onChange={(event) => onBodyChange(event.target.value)}
            rows={3}
            placeholder="Supporting copy beside or above the buttons"
          />
          {bodyWarning ? <FieldWarning message={bodyWarning} /> : null}
        </div>

        <div>
          <label
            htmlFor={`cta-label-${sectionId}`}
            className="text-xs font-medium text-foreground"
          >
            Primary button label
          </label>
          <Input
            id={`cta-label-${sectionId}`}
            value={ctaLabel}
            onChange={(event) => onCtaLabelChange(event.target.value)}
            placeholder="e.g. Contact us"
          />
          {ctaLabelWarning ? <FieldWarning message={ctaLabelWarning} /> : null}
        </div>

        <div>
          <label
            htmlFor={`cta-href-${sectionId}`}
            className="text-xs font-medium text-foreground"
          >
            Primary button link
          </label>
          <Input
            id={`cta-href-${sectionId}`}
            value={ctaHref}
            onChange={(event) => onCtaHrefChange(event.target.value)}
            placeholder="/contact or https://…"
          />
          {ctaHrefWarning ? <FieldWarning message={ctaHrefWarning} /> : null}
        </div>

        <div>
          <label
            htmlFor={`cta-secondary-label-${sectionId}`}
            className="text-xs font-medium text-foreground"
          >
            Secondary button label (optional)
          </label>
          <Input
            id={`cta-secondary-label-${sectionId}`}
            value={secondaryCtaLabel}
            onChange={(event) => onSecondaryCtaLabelChange(event.target.value)}
            placeholder="Optional second button"
          />
        </div>

        <div>
          <label
            htmlFor={`cta-secondary-href-${sectionId}`}
            className="text-xs font-medium text-foreground"
          >
            Secondary button link (optional)
          </label>
          <Input
            id={`cta-secondary-href-${sectionId}`}
            value={secondaryCtaHref}
            onChange={(event) => onSecondaryCtaHrefChange(event.target.value)}
            placeholder="/about or https://…"
          />
          {secondaryWarning ? <FieldWarning message={secondaryWarning} /> : null}
        </div>

        <div>
          <label
            htmlFor={`cta-layout-${sectionId}`}
            className="text-xs font-medium text-foreground"
          >
            Button layout
          </label>
          <select
            id={`cta-layout-${sectionId}`}
            className="mt-1 h-9 w-full rounded-md border border-border bg-background px-2 text-sm"
            value={layout}
            onChange={(event) =>
              onLayoutChange(event.target.value as MarketingCtaLayout)
            }
          >
            <option value="row">Side by side</option>
            <option value="stack">Stacked</option>
          </select>
        </div>
      </div>
    </article>
  );
}
