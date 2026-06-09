/**
 * First-run setup task list shown in the editor right after the wizard generates a draft.
 * Static guidance only (no persistence) — mirrors the cross-story task list in user-stories.md.
 */
const SETUP_TASKS: readonly string[] = [
  "Confirm your homepage headline.",
  "Confirm the action you want visitors to take.",
  "Replace the placeholder copy with your own words.",
  "Add real proof, or remove any sections you cannot back up yet.",
  "Save your draft.",
  "Publish a snapshot, then preview your site inside Daymark.",
];

export function OnboardingSetupChecklist() {
  return (
    <section
      className="mb-6 rounded-lg border border-primary/30 bg-primary/5 px-4 py-4"
      aria-label="Getting started"
    >
      <h2 className="text-sm font-semibold text-foreground">
        Your starter site is ready
      </h2>
      <p className="mt-1 text-xs text-muted-foreground">
        We filled in a safe draft. Work through these steps, starting with the
        highlighted hero. Nothing is published until you choose to publish a
        snapshot.
      </p>
      <ol className="mt-3 space-y-1.5">
        {SETUP_TASKS.map((task, index) => (
          <li key={task} className="flex gap-2 text-xs text-foreground">
            <span className="font-semibold text-primary">{index + 1}.</span>
            <span>{task}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
