import type { TeamMember } from "@atlasfront/core/features/team/types/team.types";

/**
 * Starter team members intentionally omit `photo`.
 *
 * Client forks: add files under `public/images/team/` and wire `photo` per member.
 * Do not use fake client headshots in AtlasFront main.
 */
export const teamMembers: TeamMember[] = [
  {
    id: "tm-01",
    name: "Alex Morgan",
    role: "Creative director",
    bio: "Example bio slot for brand and visual direction—replace with the real role summary in a client fork.",
    specialties: ["Brand systems", "Art direction"],
  },
  {
    id: "tm-02",
    name: "Riley Chen",
    role: "Lead engineer",
    bio: "Example bio slot for engineering leadership—replace during fork customization.",
  },
  {
    id: "tm-03",
    name: "Taylor Brooks",
    role: "Client success",
    bio: "Example bio slot for client delivery—replace with verified team copy before launch.",
  },
];
