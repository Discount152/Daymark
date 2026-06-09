export const themeConfig = {
  defaultMode: "system" as const,
  brandName: "AtlasFront",
  /** Placeholder brand accents; real brand colors map via CSS variables in `globals.css`. */
  primaryPreview: "#2563eb",
  accentPreview: "#7c3aed",
  notes: {
    interactiveToggle:
      "Interactive light/dark toggle is not implemented in Sprint 001. Colors follow system preference via CSS.",
  },
} as const;
