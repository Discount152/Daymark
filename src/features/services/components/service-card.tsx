import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/cn";
import type { Service } from "@/features/services/types/service.types";

export type ServiceCardProps = {
  service: Service;
  detailHref: string;
  detailLabel?: string;
  className?: string;
};

export function ServiceCard({
  service,
  detailHref,
  detailLabel = "View details",
  className,
}: ServiceCardProps) {
  return (
    <Card className={cn("flex h-full flex-col justify-between gap-4", className)}>
      <div className="space-y-2">
        <h3 className="text-xl font-semibold text-foreground">
          <Link
            href={detailHref}
            className="text-foreground underline-offset-4 hover:underline"
          >
            {service.title}
          </Link>
        </h3>
        <p className="text-sm text-muted-foreground">{service.description}</p>
      </div>
      <Button href={detailHref} variant="outline">
        {detailLabel}
      </Button>
    </Card>
  );
}
