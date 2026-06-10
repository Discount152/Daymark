"use client";

import { Button } from "@atlasfront/core/components/ui/button";
import { Input } from "@atlasfront/core/components/ui/input";

import {
  WEEKDAY_KEYS,
  WEEKDAY_LABELS,
  applyWeekdayHoursToRange,
  createEmptyWeeklyHours,
  serializeWeeklyHours,
  type DayHoursEntry,
  type WeekdayKey,
  type WeeklyHoursState,
} from "@/platform/onboarding/wizard/wizard-weekly-hours";

type WizardWeeklyHoursInputProps = {
  value: WeeklyHoursState;
  deferred: boolean;
  onChange: (next: WeeklyHoursState) => void;
  onDeferredChange: (deferred: boolean) => void;
};

function DayRow({
  dayKey,
  entry,
  onChange,
}: {
  dayKey: WeekdayKey;
  entry: DayHoursEntry;
  onChange: (next: DayHoursEntry) => void;
}) {
  const id = `hours-${dayKey}`;

  return (
    <div className="grid grid-cols-[3rem_1fr] items-center gap-2 sm:grid-cols-[3.5rem_1fr_auto]">
      <span className="text-xs font-medium text-foreground">
        {WEEKDAY_LABELS[dayKey]}
      </span>
      <Input
        id={id}
        value={entry.closed ? "" : entry.value}
        disabled={entry.closed}
        placeholder={entry.closed ? "Closed" : "e.g. 9–5"}
        maxLength={24}
        onChange={(event) =>
          onChange({ ...entry, value: event.target.value, closed: false })
        }
        aria-label={`${WEEKDAY_LABELS[dayKey]} hours`}
      />
      <label className="col-span-2 flex items-center gap-2 text-xs text-muted-foreground sm:col-span-1">
        <input
          type="checkbox"
          checked={entry.closed}
          onChange={(event) =>
            onChange({
              closed: event.target.checked,
              value: event.target.checked ? "" : entry.value,
            })
          }
          className="size-3.5 rounded border-border"
        />
        Closed
      </label>
    </div>
  );
}

export function WizardWeeklyHoursInput({
  value,
  deferred,
  onChange,
  onDeferredChange,
}: WizardWeeklyHoursInputProps) {
  const preview = deferred ? null : serializeWeeklyHours(value);

  function patchDay(dayKey: WeekdayKey, entry: DayHoursEntry) {
    onDeferredChange(false);
    onChange({ ...value, [dayKey]: entry });
  }

  function applyMonFriFromMonday() {
    onDeferredChange(false);
    onChange(
      applyWeekdayHoursToRange(value, "mon", "fri", {
        ...value.mon,
        closed: false,
      }),
    );
  }

  if (deferred) {
    return (
      <div className="space-y-3">
        <p className="text-sm text-muted-foreground">
          You can add opening hours later in the editor.
        </p>
        <Button
          type="button"
          variant="outline"
          className="text-xs"
          onClick={() => {
            onDeferredChange(false);
            onChange(createEmptyWeeklyHours());
          }}
        >
          Add hours now
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        {WEEKDAY_KEYS.map((dayKey) => (
          <DayRow
            key={dayKey}
            dayKey={dayKey}
            entry={value[dayKey]}
            onChange={(entry) => patchDay(dayKey, entry)}
          />
        ))}
      </div>

      <div className="flex flex-wrap gap-2">
        <Button
          type="button"
          variant="ghost"
          className="h-8 px-3 text-xs"
          onClick={() => applyMonFriFromMonday()}
        >
          Copy Mon to Mon–Fri
        </Button>
        <Button
          type="button"
          variant="ghost"
          className="h-8 px-3 text-xs"
          onClick={() => {
            onChange(createEmptyWeeklyHours());
            onDeferredChange(true);
          }}
        >
          Add later
        </Button>
      </div>

      {preview ? (
        <div className="rounded-lg border border-dashed border-border bg-surface-muted/30 px-4 py-3">
          <p className="text-xs font-medium text-foreground">Preview</p>
          <p className="mt-1 text-xs text-muted-foreground">{preview}</p>
        </div>
      ) : (
        <p className="text-xs text-muted-foreground">
          Optional — leave blank or choose &ldquo;Add later&rdquo;.
        </p>
      )}
    </div>
  );
}
