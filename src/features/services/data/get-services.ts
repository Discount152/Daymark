import { services } from "@/content/services/services.content";
import type { Service } from "@atlasfront/core/features/services/types/service.types";

export function getServices(): Service[] {
  return services;
}
