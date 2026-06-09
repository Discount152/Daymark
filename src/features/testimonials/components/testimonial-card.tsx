import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/cn";
import { testimonialIsVerified } from "@/features/testimonials/lib/testimonial-readiness";
import type { Testimonial } from "@/features/testimonials/types/testimonial.types";

export type TestimonialCardFooterMode = "full" | "attribution";

export type TestimonialCardProps = {
  testimonial: Testimonial;
  /** Recipe previews use a single attribution line instead of name/role/company. */
  footerMode?: TestimonialCardFooterMode;
  className?: string;
};

function formatPublishedAt(value: string): string {
  const parsed = Date.parse(value);
  if (Number.isNaN(parsed)) {
    return value;
  }
  return new Intl.DateTimeFormat(undefined, {
    year: "numeric",
    month: "short",
  }).format(new Date(parsed));
}

function RatingStars({ rating }: { rating: number }) {
  const clamped = Math.min(5, Math.max(1, Math.round(rating)));
  return (
    <p
      className="text-sm text-muted-foreground"
      aria-label={`${clamped} out of 5 stars`}
    >
      <span aria-hidden="true">{"★".repeat(clamped)}</span>
      <span className="sr-only">{clamped} out of 5</span>
    </p>
  );
}

export function TestimonialCard({
  testimonial,
  footerMode = "full",
  className,
}: TestimonialCardProps) {
  const verified = testimonialIsVerified(testimonial);

  return (
    <Card className={cn("flex h-full flex-col gap-4", className)}>
      <div className="flex flex-wrap items-center gap-2">
        {!verified ? (
          <Badge variant="dashed">Demo</Badge>
        ) : (
          <Badge>Verified</Badge>
        )}
        {testimonial.rating != null ? (
          <RatingStars rating={testimonial.rating} />
        ) : null}
        {testimonial.publishedAt ? (
          <time
            className="text-xs text-muted-foreground"
            dateTime={testimonial.publishedAt}
          >
            {formatPublishedAt(testimonial.publishedAt)}
          </time>
        ) : null}
      </div>
      <blockquote className="text-base leading-relaxed text-foreground">
        “{testimonial.quote}”
      </blockquote>
      <footer className="mt-auto space-y-2 border-t border-border pt-4 text-sm text-muted-foreground">
        {footerMode === "attribution" ? (
          <p className="font-medium text-foreground">{testimonial.name}</p>
        ) : (
          <>
            <p className="font-medium text-foreground">{testimonial.name}</p>
            <p>{testimonial.role}</p>
            <p>
              <span className="text-muted-foreground">Source: </span>
              {testimonial.company}
            </p>
            {testimonial.location ? (
              <p>
                <span className="text-muted-foreground">Location: </span>
                {testimonial.location}
              </p>
            ) : null}
          </>
        )}
      </footer>
    </Card>
  );
}
