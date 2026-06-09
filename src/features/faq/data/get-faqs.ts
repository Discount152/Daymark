import { faqs } from "@/content/faqs/faqs.content";
import type { Faq } from "@atlasfront/core/features/faq/types/faq.types";

export function getFaqs(): Faq[] {
  return faqs;
}
