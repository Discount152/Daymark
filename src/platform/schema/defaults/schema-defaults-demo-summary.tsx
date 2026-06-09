import {
  listPageSchemaDefaults,
  SCHEMA_DEMO_DEFAULT_ID,
} from "@/platform/schema/defaults/get-page-schema-default";

/** Read-only list of static page schema defaults — no selection UI. */
export function SchemaDefaultsDemoSummary() {
  const defaults = listPageSchemaDefaults();

  return (
    <section
      className="space-y-3 rounded-lg border border-border bg-background px-4 py-3"
      aria-labelledby="schema-defaults-demo-heading"
    >
      <h3
        id="schema-defaults-demo-heading"
        className="text-sm font-semibold text-foreground"
      >
        Page schema defaults (static seeds)
      </h3>
      <p className="text-xs text-muted-foreground">
        Future wizard/onboarding can load these patterns. Not persisted. Demo site
        home uses page template{" "}
        <code className="text-foreground">{SCHEMA_DEMO_DEFAULT_ID}</code> inside{" "}
        <code className="text-foreground">basic-business-site</code>.
      </p>
      <ul className="space-y-2 text-xs">
        {defaults.map((entry) => (
          <li key={entry.id} className="text-muted-foreground">
            <span className="font-medium text-foreground">{entry.label}</span>{" "}
            <span className="text-muted-foreground">({entry.id})</span>
            <span className="block">{entry.description}</span>
            <span className="block text-muted-foreground/80">
              {entry.page.sections.length} sections
              {entry.page.layout?.zones?.length
                ? ` · ${entry.page.layout.zones.length} layout zone(s)`
                : " · flat layout (implicit main zone)"}{" "}
              · {entry.category}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
