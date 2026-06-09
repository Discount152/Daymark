import type { TeamMember } from "@/features/team/types/team.types";

/** Honest team photo state for UI notes — not a runtime validation framework. */
export type TeamReadinessState =
  | "empty"
  | "no-photos"
  | "partial"
  | "launch-ready";

export function memberHasTeamPhoto(member: TeamMember): boolean {
  const photo = member.photo;
  return Boolean(photo?.src.trim() && photo.alt.trim());
}

export function summarizeTeamReadiness(
  members: readonly TeamMember[],
): TeamReadinessState {
  if (members.length === 0) {
    return "empty";
  }

  const withPhoto = members.filter(memberHasTeamPhoto).length;
  if (withPhoto === 0) {
    return "no-photos";
  }
  if (withPhoto < members.length) {
    return "partial";
  }
  return "launch-ready";
}

const READINESS_NOTES: Record<
  Exclude<TeamReadinessState, "launch-ready">,
  string
> = {
  empty: "Team members will appear here once content is added.",
  "no-photos":
    "Members are listed, but no photos are wired yet. Add photos in team content when assets are ready—this is not launch-ready people proof.",
  partial:
    "Some members include photos; others still need headshots and alt text before the team page is launch-ready.",
};

export function getTeamReadinessNote(
  state: TeamReadinessState,
): string | null {
  if (state === "launch-ready") {
    return null;
  }
  return READINESS_NOTES[state];
}
