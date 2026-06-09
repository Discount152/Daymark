import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";

export type MarketingCtaSectionProps = {
  title: string;
  body: string;
  ctaHref: string;
  ctaLabel: string;
  secondaryCtaHref?: string;
  secondaryCtaLabel?: string;
  /** `row` — side-by-side on larger screens; `stack` — vertical block (e.g. FAQ). */
  layout?: "row" | "stack";
  /** Stable id for the heading when multiple CTAs could appear on one page. */
  titleId?: string;
  className?: string;
};

export function MarketingCtaSection({
  title,
  body,
  ctaHref,
  ctaLabel,
  secondaryCtaHref,
  secondaryCtaLabel,
  layout = "row",
  titleId = "marketing-cta-title",
  className,
}: MarketingCtaSectionProps) {
  const isStack = layout === "stack";

  return (
    <section
      className={cn(
        "rounded-2xl border border-border bg-surface-muted/40 p-8 sm:p-10",
        className,
      )}
      aria-labelledby={titleId}
    >
      <div
        className={cn(
          isStack
            ? "space-y-4"
            : "flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between",
        )}
      >
        <div className="space-y-2">
          <h2
            id={titleId}
            className={cn(
              "font-semibold tracking-tight text-foreground",
              isStack ? "text-xl" : "text-2xl sm:text-3xl",
            )}
          >
            {title}
          </h2>
          <p className="max-w-xl text-base leading-7 text-muted-foreground">
            {body}
          </p>
        </div>
        <div className="flex flex-wrap gap-3 sm:shrink-0">
          <Button href={ctaHref} variant="primary" className="w-full sm:w-auto">
            {ctaLabel}
          </Button>
          {secondaryCtaHref && secondaryCtaLabel ? (
            <Button
              href={secondaryCtaHref}
              variant="outline"
              className="w-full sm:w-auto"
            >
              {secondaryCtaLabel}
            </Button>
          ) : null}
        </div>
      </div>
    </section>
  );
}
