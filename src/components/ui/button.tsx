import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

export type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";

const variantClasses: Record<ButtonVariant, string> = {
  primary: "bg-primary text-primary-foreground shadow-sm hover:bg-primary/90",
  secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
  outline:
    "border border-border bg-transparent text-foreground hover:bg-surface-muted",
  ghost: "text-foreground hover:bg-surface-muted",
};

const baseClass =
  "inline-flex items-center justify-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50";

type Common = {
  variant?: ButtonVariant;
  className?: string;
  children: React.ReactNode;
};

type LinkButtonProps = Common &
  Omit<ComponentProps<typeof Link>, "className" | "children"> & {
    href: string;
  };

type NativeButtonProps = Common &
  Omit<ComponentProps<"button">, "className" | "children"> & {
    href?: undefined;
  };

export type ButtonProps = LinkButtonProps | NativeButtonProps;

function ButtonLink({
  variant = "primary",
  className,
  children,
  href,
  ...linkProps
}: LinkButtonProps) {
  const classes = cn(baseClass, variantClasses[variant], className);
  return (
    <Link href={href} className={classes} {...linkProps}>
      {children}
    </Link>
  );
}

function ButtonNative({
  variant = "primary",
  className,
  children,
  ...buttonProps
}: NativeButtonProps) {
  const classes = cn(baseClass, variantClasses[variant], className);
  return (
    <button
      className={classes}
      type={buttonProps.type ?? "button"}
      {...buttonProps}
    >
      {children}
    </button>
  );
}

export function Button(props: ButtonProps) {
  if ("href" in props && props.href) {
    return <ButtonLink {...(props as LinkButtonProps)} />;
  }
  return <ButtonNative {...(props as NativeButtonProps)} />;
}
