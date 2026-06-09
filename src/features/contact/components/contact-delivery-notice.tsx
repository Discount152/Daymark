import { cn } from "@/lib/cn";

export type ContactDeliveryNoticeProps = {
  message: string;
  className?: string;
};

/** Honest delivery boundary — not a success state. */
export function ContactDeliveryNotice({
  message,
  className,
}: ContactDeliveryNoticeProps) {
  return (
    <p
      role="status"
      className={cn(
        "rounded-lg border border-border bg-surface-muted px-4 py-3 text-sm text-muted-foreground",
        className,
      )}
    >
      {message}
    </p>
  );
}
