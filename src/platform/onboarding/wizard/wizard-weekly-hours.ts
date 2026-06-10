export const WEEKDAY_KEYS = [
  "mon",
  "tue",
  "wed",
  "thu",
  "fri",
  "sat",
  "sun",
] as const;

export type WeekdayKey = (typeof WEEKDAY_KEYS)[number];

export const WEEKDAY_LABELS: Record<WeekdayKey, string> = {
  mon: "Mon",
  tue: "Tue",
  wed: "Wed",
  thu: "Thu",
  fri: "Fri",
  sat: "Sat",
  sun: "Sun",
};

export type DayHoursEntry = {
  closed: boolean;
  value: string;
};

export type WeeklyHoursState = Record<WeekdayKey, DayHoursEntry>;

export function createEmptyWeeklyHours(): WeeklyHoursState {
  return {
    mon: { closed: false, value: "" },
    tue: { closed: false, value: "" },
    wed: { closed: false, value: "" },
    thu: { closed: false, value: "" },
    fri: { closed: false, value: "" },
    sat: { closed: false, value: "" },
    sun: { closed: false, value: "" },
  };
}

type DaySegment = {
  start: WeekdayKey;
  end: WeekdayKey;
  label: string;
};

function weekdayIndex(key: WeekdayKey): number {
  return WEEKDAY_KEYS.indexOf(key);
}

/** Compresses consecutive days with the same hours label into ranges (Mon–Fri 9–5). */
export function serializeWeeklyHours(state: WeeklyHoursState): string | null {
  const segments: DaySegment[] = [];

  for (const key of WEEKDAY_KEYS) {
    const entry = state[key];
    const label = entry.closed ? "Closed" : entry.value.trim();
    if (!entry.closed && label.length === 0) {
      continue;
    }

    const last = segments.at(-1);
    if (last && last.label === label) {
      last.end = key;
      continue;
    }

    segments.push({ start: key, end: key, label });
  }

  if (segments.length === 0) {
    return null;
  }

  return segments
    .map(({ start, end, label }) => {
      const startLabel = WEEKDAY_LABELS[start];
      const endLabel = WEEKDAY_LABELS[end];
      const dayPart =
        start === end ? startLabel : `${startLabel}–${endLabel}`;
      return `${dayPart} ${label}`;
    })
    .join(", ");
}

export function applyWeekdayHoursToRange(
  state: WeeklyHoursState,
  from: WeekdayKey,
  to: WeekdayKey,
  source: DayHoursEntry,
): WeeklyHoursState {
  const next = { ...state };
  const start = weekdayIndex(from);
  const end = weekdayIndex(to);
  const [lo, hi] = start <= end ? [start, end] : [end, start];

  for (let index = lo; index <= hi; index += 1) {
    const key = WEEKDAY_KEYS[index];
    next[key] = { ...source };
  }

  return next;
}

export function weeklyHoursHasContent(state: WeeklyHoursState): boolean {
  return WEEKDAY_KEYS.some((key) => {
    const entry = state[key];
    return entry.closed || entry.value.trim().length > 0;
  });
}
