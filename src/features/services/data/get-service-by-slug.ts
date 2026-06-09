import { services } from "@/content/services/services.content";
import type { Service } from "@/features/services/types/service.types";

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}
