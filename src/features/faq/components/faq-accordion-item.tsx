import type { Faq } from "@/features/faq/types/faq.types";
import { cn } from "@/lib/cn";

export type FaqAccordionItemProps = {
  faq: Faq;
  className?: string;
};

export function FaqAccordionItem({ faq, className }: FaqAccordionItemProps) {
  return (
    <details
      className={cn(
        "group rounded-xl border border-border bg-surface px-4 py-3 shadow-sm open:bg-surface-muted/40",
        className,
      )}
    >
      <summary className="cursor-pointer list-none text-base font-semibold text-foreground marker:content-none [&::-webkit-details-marker]:hidden">
        <span className="flex items-center justify-between gap-3">
          {faq.question}
          <span
            className="text-muted-foreground transition group-open:rotate-180"
            aria-hidden
          >
            ▾
          </span>
        </span>
      </summary>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
        {faq.answer}
      </p>
    </details>
  );
}
