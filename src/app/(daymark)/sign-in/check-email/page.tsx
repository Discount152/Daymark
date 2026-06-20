import { redirect } from "next/navigation";

type LegacyCheckEmailPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function LegacyCheckEmailPage({
  searchParams,
}: LegacyCheckEmailPageProps) {
  const query = await searchParams;
  const params = new URLSearchParams();

  for (const [key, value] of Object.entries(query)) {
    const resolved = Array.isArray(value) ? value[0] : value;
    if (resolved) {
      params.set(key, resolved);
    }
  }

  const suffix = params.toString();
  redirect(
    suffix
      ? `/create-account/check-email?${suffix}`
      : "/create-account/check-email",
  );
}
