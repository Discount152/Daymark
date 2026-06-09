import type { TeamMember } from "@/features/team/types/team.types";
import { TeamMemberCard } from "@/features/team/components/team-member-card";
import {
  getTeamReadinessNote,
  summarizeTeamReadiness,
} from "@/features/team/lib/team-readiness";
import { cn } from "@/lib/cn";

export type TeamGridProps = {
  members: readonly TeamMember[];
  showReadinessNote?: boolean;
  className?: string;
};

export function TeamGrid({
  members,
  showReadinessNote = false,
  className,
}: TeamGridProps) {
  const readiness = summarizeTeamReadiness(members);
  const readinessNote = showReadinessNote
    ? getTeamReadinessNote(readiness)
    : null;

  if (members.length === 0) {
    return (
      <p className={cn("text-sm text-muted-foreground", className)}>
        {getTeamReadinessNote("empty")}
      </p>
    );
  }

  return (
    <div className={cn("space-y-6", className)}>
      {readinessNote ? (
        <p
          className="rounded-lg border border-border bg-surface-muted px-4 py-3 text-sm text-muted-foreground"
          role="status"
        >
          {readinessNote}
        </p>
      ) : null}
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {members.map((member) => (
          <li key={member.id}>
            <TeamMemberCard member={member} />
          </li>
        ))}
      </ul>
    </div>
  );
}
