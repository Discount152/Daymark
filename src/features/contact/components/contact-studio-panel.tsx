import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/cn";
import type { ContactStudioInfo } from "@/features/contact/types/contact.types";

export type ContactStudioPanelProps = {
  title: string;
  studio: ContactStudioInfo;
  officeNote: string;
  servicesHref?: string;
  servicesLabel?: string;
  className?: string;
};

export function ContactStudioPanel({
  title,
  studio,
  officeNote,
  servicesHref = "/services",
  servicesLabel = "View services",
  className,
}: ContactStudioPanelProps) {
  const phoneHref = `tel:${studio.phone.replace(/[^\d+]/g, "")}`;

  return (
    <Card className={cn("space-y-4", className)}>
      <h2 className="text-lg font-semibold text-foreground">{title}</h2>
      <dl className="space-y-3 text-sm text-muted-foreground">
        <div>
          <dt className="font-medium text-foreground">Legal name</dt>
          <dd>{studio.legalName}</dd>
        </div>
        <div>
          <dt className="font-medium text-foreground">Email</dt>
          <dd>
            <a
              href={`mailto:${studio.email}`}
              className="text-primary underline-offset-4 hover:underline"
            >
              {studio.email}
            </a>
          </dd>
        </div>
        <div>
          <dt className="font-medium text-foreground">Phone</dt>
          <dd>
            <a
              href={phoneHref}
              className="text-primary underline-offset-4 hover:underline"
            >
              {studio.phone}
            </a>
          </dd>
        </div>
        <div>
          <dt className="font-medium text-foreground">Address</dt>
          <dd>
            {studio.addressLine}
            <br />
            {studio.city}, {studio.region} {studio.postalCode}
            <br />
            {studio.country}
          </dd>
        </div>
      </dl>
      <p className="text-sm text-muted-foreground">{officeNote}</p>
      <p className="text-sm text-muted-foreground">
        Mailto and phone links above are the working alternate path while the
        built-in form remains a stub (Outcome 1).
      </p>
      <Button href={servicesHref} variant="outline">
        {servicesLabel}
      </Button>
    </Card>
  );
}
