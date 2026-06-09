import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/cn";

export type PrincipleItem = {
  title: string;
  body: string;
};

export type PrinciplesSectionProps = {
  title: string;
  items: readonly PrincipleItem[];
  className?: string;
};

export function PrinciplesSection({
  title,
  items,
  className,
}: PrinciplesSectionProps) {
  return (
    <Section spacing="lg" tone="default" className={cn(className)}>
      <Container className="space-y-10">
        <div className="max-w-2xl space-y-3">
          <h2 className="text-3xl font-semibold tracking-tight text-foreground">
            {title}
          </h2>
        </div>
        <ul className="grid gap-6 md:grid-cols-3">
          {items.map((item) => (
            <li key={item.title}>
              <Card className="h-full">
                <h3 className="text-lg font-semibold text-foreground">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {item.body}
                </p>
              </Card>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
