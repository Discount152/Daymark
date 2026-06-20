import { Card } from "@atlasfront/core/components/ui/card";
import { Container } from "@atlasfront/core/components/layout/container";
import type { ReactNode } from "react";

type AuthPageShellProps = {
  title: string;
  description?: string;
  children: ReactNode;
  footer?: ReactNode;
};

export function AuthPageShell({
  title,
  description,
  children,
  footer,
}: AuthPageShellProps) {
  return (
    <Container size="narrow" className="py-16 sm:py-24">
      <div className="mx-auto max-w-md space-y-6">
        <div className="space-y-2 text-center">
          <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
          {description ? (
            <p className="text-sm text-muted-foreground">{description}</p>
          ) : null}
        </div>

        <Card className="space-y-4">{children}</Card>

        {footer ? (
          <p className="text-center text-xs text-muted-foreground">{footer}</p>
        ) : null}
      </div>
    </Container>
  );
}
