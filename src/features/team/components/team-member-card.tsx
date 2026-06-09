import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/cn";
import { memberHasTeamPhoto } from "@/features/team/lib/team-readiness";
import type { TeamMember } from "@/features/team/types/team.types";

export type TeamMemberCardProps = {
  member: TeamMember;
  className?: string;
};

export function TeamMemberCard({ member, className }: TeamMemberCardProps) {
  const hasPhoto = memberHasTeamPhoto(member);
  const photo = hasPhoto ? member.photo : undefined;

  return (
    <Card className={cn("flex h-full flex-col gap-0 overflow-hidden p-0", className)}>
      <figure className="relative aspect-[4/3] bg-surface-muted sm:aspect-square">
        {photo ? (
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            className="object-cover"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-1 p-4 text-center">
            <span className="sr-only">
              No photo added yet for {member.name}. Add a photo in team content
              when assets are ready.
            </span>
            <p
              aria-hidden="true"
              className="text-sm font-medium text-muted-foreground"
            >
              No photo added yet
            </p>
          </div>
        )}
      </figure>
      <figcaption className="flex flex-1 flex-col gap-4 p-6">
        <div>
          <h2 className="text-xl font-semibold text-foreground">{member.name}</h2>
          <p className="text-sm text-muted-foreground">{member.role}</p>
        </div>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {member.bio}
        </p>
        {member.specialties && member.specialties.length > 0 ? (
          <div className="mt-auto flex flex-wrap gap-2">
            {member.specialties.map((tag) => (
              <Badge key={tag}>{tag}</Badge>
            ))}
          </div>
        ) : null}
      </figcaption>
    </Card>
  );
}
