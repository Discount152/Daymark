export type SendEmailInput = {
  to: string;
  subject: string;
  text: string;
  html?: string;
};

function getSiteOrigin(): string {
  return (
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ??
    "http://localhost:3001"
  );
}

/** Dev-friendly email sender. Logs links when no provider is configured. */
export async function sendEmail(input: SendEmailInput): Promise<void> {
  const provider = process.env.EMAIL_PROVIDER?.trim();

  if (!provider || provider === "console") {
    console.info("[daymark:email]", {
      to: input.to,
      subject: input.subject,
      text: input.text,
    });
    return;
  }

  // Production providers are configured explicitly — do not pretend they work.
  throw new Error(
    `EMAIL_PROVIDER=${provider} is not implemented. Set EMAIL_PROVIDER=console for local dev or wire a provider.`,
  );
}

export function buildAuthLink(path: string, rawToken: string): string {
  const origin = getSiteOrigin();
  const url = new URL(path, origin);
  url.searchParams.set("token", rawToken);
  return url.toString();
}

export async function sendSignupVerificationEmail(
  email: string,
  rawToken: string,
): Promise<void> {
  const link = buildAuthLink("/api/auth/email/verify-signup", rawToken);

  await sendEmail({
    to: email,
    subject: "Verify your Daymark email",
    text: `Verify your email to continue creating your Daymark account:\n\n${link}\n\nThis link expires in 24 hours.`,
    html: `<p>Verify your email to continue creating your Daymark account.</p><p><a href="${link}">Verify email</a></p><p>This link expires in 24 hours.</p>`,
  });
}

export async function sendPasswordResetEmail(
  email: string,
  rawToken: string,
): Promise<void> {
  const link = buildAuthLink("/reset-password", rawToken);

  await sendEmail({
    to: email,
    subject: "Reset your Daymark password",
    text: `Reset your Daymark password:\n\n${link}\n\nThis link expires in 1 hour. If you did not request this, you can ignore this email.`,
    html: `<p>Reset your Daymark password.</p><p><a href="${link}">Reset password</a></p><p>This link expires in 1 hour.</p>`,
  });
}
