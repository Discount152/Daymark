/**
 * Optional headshot wired in `public/` and referenced from team content.
 * When `photo` is set, `alt` must be non-empty (accessibility).
 */
export type TeamMemberPhoto = {
  src: string;
  alt: string;
};

/**
 * Team member record. `photo` is optional until client assets exist.
 *
 * Readiness (see `team-readiness.ts`):
 * - **no-photos** — members exist, none have `photo`
 * - **partial** — some members have `photo`, others do not
 * - **launch-ready** — every member has `photo` with `src` + `alt`
 */
export type TeamMember = {
  id: string;
  name: string;
  role: string;
  bio: string;
  specialties?: string[];
  photo?: TeamMemberPhoto;
};
