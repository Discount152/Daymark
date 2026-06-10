import { describe, expect, it } from "vitest";

import {
  applyWeekdayHoursToRange,
  createEmptyWeeklyHours,
  serializeWeeklyHours,
} from "@/platform/onboarding/wizard/wizard-weekly-hours";

describe("wizard-weekly-hours", () => {
  it("serializes a single day", () => {
    const state = createEmptyWeeklyHours();
    state.mon = { closed: false, value: "9–5" };
    expect(serializeWeeklyHours(state)).toBe("Mon 9–5");
  });

  it("compresses consecutive weekdays with the same hours", () => {
    const state = createEmptyWeeklyHours();
    for (const key of ["mon", "tue", "wed", "thu", "fri"] as const) {
      state[key] = { closed: false, value: "9–5" };
    }
    state.sat = { closed: false, value: "10–2" };
    state.sun = { closed: true, value: "" };

    expect(serializeWeeklyHours(state)).toBe(
      "Mon–Fri 9–5, Sat 10–2, Sun Closed",
    );
  });

  it("returns null when no hours are set", () => {
    expect(serializeWeeklyHours(createEmptyWeeklyHours())).toBeNull();
  });

  it("copies Monday hours across Mon–Fri", () => {
    const state = createEmptyWeeklyHours();
    state.mon = { closed: false, value: "8–4" };
    const next = applyWeekdayHoursToRange(state, "mon", "fri", state.mon);
    expect(serializeWeeklyHours(next)).toBe("Mon–Fri 8–4");
  });
});
