import type { Service } from "@/features/services/types/service.types";
import { ServiceCard } from "@/features/services/components/service-card";
import { cn } from "@/lib/cn";

export type ServicesListProps = {
  services: readonly Service[];
  detailLabel?: string;
  className?: string;
};

export function ServicesList({
  services,
  detailLabel = "View details",
  className,
}: ServicesListProps) {
  if (services.length === 0) {
    return (
      <p className={cn("text-sm text-muted-foreground", className)}>
        Service offerings will appear here once content is added.
      </p>
    );
  }

  return (
    <ul className={cn("grid gap-6 sm:grid-cols-2", className)}>
      {services.map((service) => (
        <li key={service.slug}>
          <ServiceCard
            service={service}
            detailHref={`/services/${service.slug}`}
            detailLabel={detailLabel}
          />
        </li>
      ))}
    </ul>
  );
}
