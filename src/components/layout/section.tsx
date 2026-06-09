import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";

export type SectionSpacing = "md" | "lg";
export type SectionTone = "default" | "muted" | "elevated";

const spacingClasses: Record<SectionSpacing, string> = {
  md: "py-12 sm:py-16",
  lg: "py-16 sm:py-20",
};

const toneClasses: Record<SectionTone, string> = {
  default: "bg-background",
  muted: "border-y border-border bg-surface-muted/40",
  elevated: "border-b border-border bg-surface",
};

export type SectionProps = ComponentPropsWithoutRef<"section"> & {
  spacing?: SectionSpacing;
  tone?: SectionTone;
};

/** Full-width page band with consistent vertical rhythm and semantic surface tones. */
export function Section({
  spacing = "md",
  tone = "default",
  className,
  children,
  ...props
}: SectionProps) {
  return (
    <section
      className={cn(spacingClasses[spacing], toneClasses[tone], className)}
      {...props}
    >
      {children}
    </section>
  );
}
