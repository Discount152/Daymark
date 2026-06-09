import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/cn";

/** Generic module list entry for roadmap-style sections. */
export type ModuleListItem = {
  label: string;
};

/** Minimal service preview row (slug + title only). */
export type ServicePreviewItem = {
  slug: string;
  title: string;
};

/**
 * Roadmap / module overview band.
 * Starter/reference-site section — receives prepared lists from the route; does not read config or feature types.
 */
export type PlannedModulesSectionProps = {
  title: string;
  description: string;
  activeModules: ModuleListItem[];
  reservedModules: ModuleListItem[];
  sampleServices: ServicePreviewItem[];
  activeModulesHeading?: string;
  reservedModulesHeading?: string;
  samplePreviewTitle?: string;
  samplePreviewDescription?: string;
  className?: string;
};

export function PlannedModulesSection({
  title,
  description,
  activeModules,
  reservedModules,
  sampleServices,
  activeModulesHeading = "Active in roadmap",
  reservedModulesHeading = "Reserved for later sprints",
  samplePreviewTitle = "Services module preview (data helpers)",
  samplePreviewDescription = "Pulled via getServices() to prove content → helper wiring without duplicating copy.",
  className,
}: PlannedModulesSectionProps) {
  return (
    <Section spacing="lg" tone="muted" className={cn(className)}>
      <Container className="space-y-10">
        <div className="max-w-3xl space-y-3">
          <h2 className="text-3xl font-semibold tracking-tight text-foreground">
            {title}
          </h2>
          <p className="text-lg text-muted-foreground">{description}</p>
        </div>
        <div className="grid gap-8 lg:grid-cols-2">
          <Card className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-primary">
              {activeModulesHeading}
            </h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {activeModules.map((item) => (
                <li key={item.label} className="flex items-center gap-2">
                  <span
                    className="inline-block size-2 rounded-full bg-success"
                    aria-hidden
                  />
                  <span className="text-foreground">{item.label}</span>
                </li>
              ))}
            </ul>
          </Card>
          <Card className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
              {reservedModulesHeading}
            </h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {reservedModules.map((item) => (
                <li key={item.label} className="flex items-center gap-2">
                  <span
                    className="inline-block size-2 rounded-full bg-muted"
                    aria-hidden
                  />
                  <span>{item.label}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>
        <Card className="border-dashed border-border-strong bg-surface-elevated">
          <h3 className="text-sm font-semibold text-foreground">
            {samplePreviewTitle}
          </h3>
          <p className="mt-2 text-sm text-muted-foreground">
            {samplePreviewDescription}
          </p>
          <ul className="mt-4 space-y-2 text-sm text-foreground">
            {sampleServices.map((service) => (
              <li key={service.slug}>
                <span className="font-medium">{service.title}</span>
                <span className="text-muted-foreground"> — {service.slug}</span>
              </li>
            ))}
          </ul>
        </Card>
      </Container>
    </Section>
  );
}
