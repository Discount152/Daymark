import { hash, verify } from "@node-rs/argon2";

export { validatePassword, PASSWORD_REQUIREMENTS } from "./password-policy";
export type { PasswordValidationResult } from "./password-policy";

export async function hashPassword(password: string): Promise<string> {
  return hash(password, {
    algorithm: 2, // Argon2id
    memoryCost: 19456,
    timeCost: 2,
    parallelism: 1,
  });
}

export async function verifyPassword(
  password: string,
  passwordHash: string,
): Promise<boolean> {
  try {
    return await verify(passwordHash, password);
  } catch {
    return false;
  }
}
