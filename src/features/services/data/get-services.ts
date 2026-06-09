import { services } from "@/content/services/services.content";
import type { Service } from "@/features/services/types/service.types";

export function getServices(): Service[] {
  return services;
}
