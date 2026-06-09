import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { cn } from "@/lib/cn";

export type NextStepsSectionProps = {
  title: string;
  body: string;
  className?: string;
};

export function NextStepsSection({
  title,
  body,
  className,
}: NextStepsSectionProps) {
  return (
    <Section spacing="lg" tone="default" className={cn(className)}>
      <Container size="narrow" className="space-y-4 text-center sm:text-left">
        <h2 className="text-3xl font-semibold tracking-tight text-foreground">
          {title}
        </h2>
        <p className="text-lg text-muted-foreground">{body}</p>
      </Container>
    </Section>
  );
}
