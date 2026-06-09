export type UnsupportedSectionProps = {
  sectionId: string;
  type: string;
};

export function UnsupportedSection({ sectionId, type }: UnsupportedSectionProps) {
  return (
    <div
      className="rounded-lg border border-dashed border-border bg-surface-muted px-4 py-3 text-sm text-muted-foreground"
      role="status"
    >
      Unsupported section type: <span className="font-medium text-foreground">{type}</span>{" "}
      (id: {sectionId}). Register this type in the render registry to render it.
    </div>
  );
}
