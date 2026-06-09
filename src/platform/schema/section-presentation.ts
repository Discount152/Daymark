/**
 * Lightweight section presentation for schema rendering (Sprint 113).
 * Not visual-preset runtime switching — wrapper spacing/tone only.
 */

export type SectionPresentationSpacing = "compact" | "normal" | "spacious";

export type SectionPresentationTone = "default" | "muted" | "accent";

export type SectionPresentation = {
  spacing?: SectionPresentationSpacing;
  tone?: SectionPresentationTone;
};
