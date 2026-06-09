import { teamMembers } from "@/content/team/team.content";
import type { TeamMember } from "@/features/team/types/team.types";

export function getTeamMembers(): TeamMember[] {
  return teamMembers;
}
