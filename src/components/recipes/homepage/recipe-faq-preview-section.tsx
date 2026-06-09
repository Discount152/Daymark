import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { Button } from "@/components/ui/button";
import { FaqList } from "@/features/faq/components/faq-list";
import type { Faq } from "@/features/faq/types/faq.types";

export type RecipeFaqPreviewSectionProps = {
  title: string;
  description?: string;
  items: readonly Faq[];
  viewAllHref?: string;
  viewAllLabel?: string;
  sectionId?: string;
};

export function RecipeFaqPreviewSection({
  title,
  description,
  items,
  viewAllHref,
  viewAllLabel,
  sectionId = "recipe-faq-preview",
}: RecipeFaqPreviewSectionProps) {
  return (
    <Section spacing="lg" tone="muted" id={sectionId}>
      <Container className="space-y-10">
        <div className="max-w-2xl space-y-3">
          <h2 className="text-3xl font-semibold tracking-tight text-foreground">
            {title}
          </h2>
          {description ? (
            <p className="text-base text-muted-foreground">{description}</p>
          ) : null}
        </div>
        <FaqList faqs={items} />
        {viewAllHref && viewAllLabel ? (
          <div>
            <Button href={viewAllHref} variant="secondary">
              {viewAllLabel}
            </Button>
          </div>
        ) : null}
      </Container>
    </Section>
  );
}
