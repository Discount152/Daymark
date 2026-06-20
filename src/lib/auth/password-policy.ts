export type PasswordValidationResult =
  | { ok: true }
  | { ok: false; message: string };

const MIN_PASSWORD_LENGTH = 8;

export const PASSWORD_REQUIREMENTS = [
  "At least 8 characters",
  "At least one capital letter",
  "At least one number",
  "At least one symbol",
] as const;

export function validatePassword(password: string): PasswordValidationResult {
  if (password.length < MIN_PASSWORD_LENGTH) {
    return {
      ok: false,
      message: `Password must be at least ${MIN_PASSWORD_LENGTH} characters.`,
    };
  }

  if (!/[A-Z]/.test(password)) {
    return {
      ok: false,
      message: "Password must contain at least one capital letter.",
    };
  }

  if (!/[0-9]/.test(password)) {
    return {
      ok: false,
      message: "Password must contain at least one number.",
    };
  }

  if (!/[^A-Za-z0-9]/.test(password)) {
    return {
      ok: false,
      message: "Password must contain at least one symbol.",
    };
  }

  return { ok: true };
}
