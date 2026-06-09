import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/cn";

/** Standard inner-page header — use on marketing/legal routes (homepage uses `HeroSection`). */
export type PageHeroSectionProps = {
  eyebrow?: string;
  title: string;
  description: string;
  className?: string;
};

export function PageHeroSection({
  eyebrow,
  title,
  description,
  className,
}: PageHeroSectionProps) {
  return (
    <header className={cn("space-y-4", className)}>
      {eyebrow ? <Badge>{eyebrow}</Badge> : null}
      <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
        {title}
      </h1>
      <p className="max-w-3xl text-lg leading-7 text-muted-foreground">
        {description}
      </p>
    </header>
  );
}
