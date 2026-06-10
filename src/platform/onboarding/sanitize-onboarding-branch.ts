import {
  archetypeSupportsOfferings,
  MAX_HOURS_LENGTH,
  MAX_IMAGE_URL_LENGTH,
  MAX_LOCATION_LENGTH,
  MAX_OFFERING_LENGTH,
  MAX_OFFERINGS,
  MAX_PRICING_STARTING_AT_LENGTH,
  MAX_SERVICE_AREA_LENGTH,
  MAX_SPECIALTIES,
  MAX_SPECIALTY_LENGTH,
  MAX_VISIT_NOTES_LENGTH,
  MAX_WORK_SAMPLE_URLS,
  MAX_WORK_TYPE_LENGTH,
  type ContactMethod,
  type InquiryMethod,
  type LocalVisitorAction,
  type OnboardingImagePlan,
  type OnboardingAnswers,
  type PricingDisplay,
  type SiteArchetypeId,
  type TrustSignalId,
  type VisitMode,
} from "@/platform/onboarding/onboarding-types";
import {
  getBranchStepsForArchetype,
  type BranchStepKey,
} from "@/platform/onboarding/wizard/get-wizard-branch-steps";

const CONTACT_METHODS: readonly ContactMethod[] = [
  "call",
  "form",
  "quote",
  "external-booking",
];
const VISIT_MODES: readonly VisitMode[] = [
  "in-person",
  "appointment-only",
  "remote",
];
const LOCAL_ACTIONS: readonly LocalVisitorAction[] = [
  "directions",
  "call",
  "contact",
  "menu",
];
const INQUIRY_METHODS: readonly InquiryMethod[] = [
  "email",
  "form",
  "external-booking",
  "social",
];
const PRICING_DISPLAYS: readonly PricingDisplay[] = [
  "none",
  "starting-at",
  "custom-quote",
  "later",
];
const TRUST_SIGNALS: readonly TrustSignalId[] = [
  "licensed",
  "insured",
  "years-open",
  "fast-response",
  "family-owned",
];
const IMAGE_PLANS: readonly OnboardingImagePlan[] = ["later", "urls", "skip"];

function inSet<T extends string>(set: readonly T[], value: unknown): value is T {
  return typeof value === "string" && (set as readonly string[]).includes(value);
}

function sanitizeOptionalText(
  raw: unknown,
  maxLength: number,
): string | null {
  if (typeof raw !== "string") {
    return null;
  }
  const trimmed = raw.trim().slice(0, maxLength);
  return trimmed.length > 0 ? trimmed : null;
}

function sanitizeChipList(
  raw: unknown,
  maxCount: number,
  maxLength: number,
): string[] {
  if (!Array.isArray(raw)) {
    return [];
  }
  const cleaned: string[] = [];
  const seen = new Set<string>();
  for (const entry of raw) {
    if (typeof entry !== "string") {
      continue;
    }
    const trimmed = entry.trim().slice(0, maxLength);
    const key = trimmed.toLowerCase();
    if (trimmed.length === 0 || seen.has(key)) {
      continue;
    }
    seen.add(key);
    cleaned.push(trimmed);
    if (cleaned.length >= maxCount) {
      break;
    }
  }
  return cleaned;
}

function sanitizeOfferings(
  raw: unknown,
  archetypeId: SiteArchetypeId,
): string[] {
  if (!archetypeSupportsOfferings(archetypeId)) {
    return [];
  }
  return sanitizeChipList(raw, MAX_OFFERINGS, MAX_OFFERING_LENGTH);
}

function sanitizeImageUrl(raw: unknown): string | null {
  const text = sanitizeOptionalText(raw, MAX_IMAGE_URL_LENGTH);
  if (!text) {
    return null;
  }
  try {
    const url = new URL(text);
    if (url.protocol !== "http:" && url.protocol !== "https:") {
      return null;
    }
    return text;
  } catch {
    return null;
  }
}

function sanitizeImageUrlList(raw: unknown): string[] {
  if (!Array.isArray(raw)) {
    return [];
  }
  const cleaned: string[] = [];
  const seen = new Set<string>();
  for (const entry of raw) {
    const url = sanitizeImageUrl(entry);
    if (!url || seen.has(url.toLowerCase())) {
      continue;
    }
    seen.add(url.toLowerCase());
    cleaned.push(url);
    if (cleaned.length >= MAX_WORK_SAMPLE_URLS) {
      break;
    }
  }
  return cleaned;
}

function sanitizeTrustSignals(raw: unknown): TrustSignalId[] {
  if (!Array.isArray(raw)) {
    return [];
  }
  const cleaned: TrustSignalId[] = [];
  const seen = new Set<string>();
  for (const entry of raw) {
    if (!inSet(TRUST_SIGNALS, entry) || seen.has(entry)) {
      continue;
    }
    seen.add(entry);
    cleaned.push(entry);
  }
  return cleaned;
}

function stepApplies(archetypeId: SiteArchetypeId, step: BranchStepKey): boolean {
  return getBranchStepsForArchetype(archetypeId).includes(step);
}

/** Strips branch fields that do not apply to the chosen archetype. */
export function sanitizeOnboardingBranchFields(
  record: Record<string, unknown>,
  archetypeId: SiteArchetypeId,
): Pick<
  OnboardingAnswers,
  | "offerings"
  | "serviceArea"
  | "trustSignals"
  | "contactMethod"
  | "visitMode"
  | "location"
  | "hours"
  | "visitNotes"
  | "localVisitorAction"
  | "workType"
  | "specialties"
  | "inquiryMethod"
  | "pricingDisplay"
  | "pricingStartingAt"
  | "imagePlan"
  | "logoImageUrl"
  | "workSampleUrls"
> {
  const offerings = stepApplies(archetypeId, "offerings")
    ? sanitizeOfferings(record.offerings, archetypeId)
    : [];

  const serviceArea = stepApplies(archetypeId, "service-area")
    ? sanitizeOptionalText(record.serviceArea, MAX_SERVICE_AREA_LENGTH)
    : null;

  const trustSignals = stepApplies(archetypeId, "trust-signals")
    ? sanitizeTrustSignals(record.trustSignals)
    : [];

  const contactMethod =
    stepApplies(archetypeId, "contact-method") &&
    inSet(CONTACT_METHODS, record.contactMethod)
      ? record.contactMethod
      : null;

  const visitMode =
    stepApplies(archetypeId, "visit-mode") && inSet(VISIT_MODES, record.visitMode)
      ? record.visitMode
      : null;

  const location = stepApplies(archetypeId, "location")
    ? sanitizeOptionalText(record.location, MAX_LOCATION_LENGTH)
    : null;

  const hours = stepApplies(archetypeId, "hours")
    ? sanitizeOptionalText(record.hours, MAX_HOURS_LENGTH)
    : null;

  const visitNotes = stepApplies(archetypeId, "visit-notes")
    ? sanitizeOptionalText(record.visitNotes, MAX_VISIT_NOTES_LENGTH)
    : null;

  const localVisitorAction =
    stepApplies(archetypeId, "local-action") &&
    inSet(LOCAL_ACTIONS, record.localVisitorAction)
      ? record.localVisitorAction
      : null;

  const workType = stepApplies(archetypeId, "work-type")
    ? sanitizeOptionalText(record.workType, MAX_WORK_TYPE_LENGTH)
    : null;

  const specialties = stepApplies(archetypeId, "specialties")
    ? sanitizeChipList(record.specialties, MAX_SPECIALTIES, MAX_SPECIALTY_LENGTH)
    : [];

  const inquiryMethod =
    stepApplies(archetypeId, "inquiry-method") &&
    inSet(INQUIRY_METHODS, record.inquiryMethod)
      ? record.inquiryMethod
      : null;

  const pricingDisplay =
    stepApplies(archetypeId, "pricing") &&
    inSet(PRICING_DISPLAYS, record.pricingDisplay)
      ? record.pricingDisplay
      : null;

  const pricingStartingAt =
    pricingDisplay === "starting-at"
      ? sanitizeOptionalText(
          record.pricingStartingAt,
          MAX_PRICING_STARTING_AT_LENGTH,
        )
      : null;

  const imagePlan =
    stepApplies(archetypeId, "images") && inSet(IMAGE_PLANS, record.imagePlan)
      ? record.imagePlan
      : null;

  const logoImageUrl =
    stepApplies(archetypeId, "images") && imagePlan === "urls"
      ? sanitizeImageUrl(record.logoImageUrl)
      : null;

  const workSampleUrls =
    stepApplies(archetypeId, "images") && imagePlan === "urls"
      ? sanitizeImageUrlList(record.workSampleUrls)
      : [];

  return {
    offerings,
    serviceArea,
    trustSignals,
    contactMethod,
    visitMode,
    location,
    hours,
    visitNotes,
    localVisitorAction,
    workType,
    specialties,
    inquiryMethod,
    pricingDisplay,
    pricingStartingAt,
    imagePlan,
    logoImageUrl,
    workSampleUrls,
  };
}

/** Default branch field values for tests and fallbacks. */
export const EMPTY_BRANCH_FIELDS: Pick<
  OnboardingAnswers,
  | "offerings"
  | "serviceArea"
  | "trustSignals"
  | "contactMethod"
  | "visitMode"
  | "location"
  | "hours"
  | "visitNotes"
  | "localVisitorAction"
  | "workType"
  | "specialties"
  | "inquiryMethod"
  | "pricingDisplay"
  | "pricingStartingAt"
  | "imagePlan"
  | "logoImageUrl"
  | "workSampleUrls"
> = {
  offerings: [],
  serviceArea: null,
  trustSignals: [],
  contactMethod: null,
  visitMode: null,
  location: null,
  hours: null,
  visitNotes: null,
  localVisitorAction: null,
  workType: null,
  specialties: [],
  inquiryMethod: null,
  pricingDisplay: null,
  pricingStartingAt: null,
  imagePlan: null,
  logoImageUrl: null,
  workSampleUrls: [],
};
