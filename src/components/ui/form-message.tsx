import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export type FormMessageTone = "default" | "error";

export type FormMessageProps = HTMLAttributes<HTMLParagraphElement> & {
  tone?: FormMessageTone;
};

/** Accessible inline form feedback — use for validation hints or API status text. */
export function FormMessage({
  tone = "default",
  className,
  ...props
}: FormMessageProps) {
  return (
    <p
      role="status"
      aria-live="polite"
      className={cn(
        "text-sm",
        tone === "error" ? "text-destructive" : "text-muted-foreground",
        className,
      )}
      {...props}
    />
  );
}
