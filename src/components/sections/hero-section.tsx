import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { cn } from "@/lib/cn";

export type HeroSectionProps = {
  eyebrow?: string;
  title: string;
  description: string;
  className?: string;
};

/** Homepage hero — full-width band; marketing pages use `PageHeroSection` instead. */
export function HeroSection({
  eyebrow,
  title,
  description,
  className,
}: HeroSectionProps) {
  return (
    <Section spacing="lg" tone="elevated" className={cn(className)}>
      <Container size="narrow" className="space-y-6 text-center sm:text-left">
        {eyebrow ? (
          <p className="text-sm font-medium uppercase tracking-wide text-primary">
            {eyebrow}
          </p>
        ) : null}
        <h1 className="text-balance text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
          {title}
        </h1>
        <p className="text-pretty text-lg text-muted-foreground sm:text-xl">
          {description}
        </p>
      </Container>
    </Section>
  );
}
