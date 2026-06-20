import { PASSWORD_REQUIREMENTS } from "@/lib/auth/password-policy";

type PasswordRequirementsHintProps = {
  id?: string;
};

export function PasswordRequirementsHint({ id }: PasswordRequirementsHintProps) {
  return (
    <ul
      id={id}
      className="list-inside list-disc space-y-0.5 text-xs text-muted-foreground"
      aria-label="Password requirements"
    >
      {PASSWORD_REQUIREMENTS.map((requirement) => (
        <li key={requirement}>{requirement}</li>
      ))}
    </ul>
  );
}
