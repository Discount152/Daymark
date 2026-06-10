"use client";

import { Input } from "@atlasfront/core/components/ui/input";
import { Label } from "@atlasfront/core/components/ui/label";

import {
  MAX_HOURS_LENGTH,
  MAX_IMAGE_URL_LENGTH,
  MAX_LOCATION_LENGTH,
  MAX_OFFERINGS,
  MAX_OFFERING_LENGTH,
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
  type OnboardingAnswers,
  type OnboardingImagePlan,
  type PricingDisplay,
  type SiteArchetypeId,
  type TrustSignalId,
  type VisitMode,
} from "@/platform/onboarding/onboarding-types";
import type { BranchStepKey } from "@/platform/onboarding/wizard/get-wizard-branch-steps";
import {
  CONTACT_METHOD_OPTIONS,
  IMAGE_PLAN_OPTIONS,
  imageUrlFieldCopy,
  INQUIRY_METHOD_OPTIONS,
  LOCAL_ACTION_OPTIONS,
  PRICING_DISPLAY_OPTIONS,
  TRUST_SIGNAL_OPTIONS,
  VISIT_MODE_OPTIONS,
  WORK_TYPE_OPTIONS,
  labelForEnumOption,
  labelForTrustSignals,
} from "@/platform/onboarding/wizard/wizard-branch-content";
import {
  WizardChipInput,
  addChipEntries,
} from "@/platform/onboarding/wizard/wizard-chip-input";
import type { WizardOption } from "@/platform/onboarding/wizard/wizard-content";
import { WizardWeeklyHoursInput } from "@/platform/onboarding/wizard/wizard-weekly-hours-input";
import {
  createEmptyWeeklyHours,
  serializeWeeklyHours,
  type WeeklyHoursState,
} from "@/platform/onboarding/wizard/wizard-weekly-hours";

export type BranchFormState = {
  offerings: string[];
  offeringDraft: string;
  offeringNotice: string | null;
  serviceArea: string;
  trustSignals: TrustSignalId[];
  contactMethod: ContactMethod | null;
  visitMode: VisitMode | null;
  location: string;
  weeklyHours: WeeklyHoursState;
  hoursDeferred: boolean;
  visitNotes: string;
  localVisitorAction: LocalVisitorAction | null;
  workType: string | null;
  workTypeCustom: string;
  specialtyDraft: string;
  specialties: string[];
  specialtyNotice: string | null;
  inquiryMethod: InquiryMethod | null;
  pricingDisplay: PricingDisplay | null;
  pricingStartingAt: string;
  imagePlan: OnboardingImagePlan | null;
  logoImageUrl: string;
  workSampleUrlDraft: string;
  workSampleUrls: string[];
  workSampleNotice: string | null;
};

export const INITIAL_BRANCH_FORM_STATE: BranchFormState = {
  offerings: [],
  offeringDraft: "",
  offeringNotice: null,
  serviceArea: "",
  trustSignals: [],
  contactMethod: null,
  visitMode: null,
  location: "",
  weeklyHours: createEmptyWeeklyHours(),
  hoursDeferred: false,
  visitNotes: "",
  localVisitorAction: null,
  workType: null,
  workTypeCustom: "",
  specialtyDraft: "",
  specialties: [],
  specialtyNotice: null,
  inquiryMethod: null,
  pricingDisplay: null,
  pricingStartingAt: "",
  imagePlan: null,
  logoImageUrl: "",
  workSampleUrlDraft: "",
  workSampleUrls: [],
  workSampleNotice: null,
};

function OptionCard<T extends string>({
  option,
  selected,
  onSelect,
}: {
  option: WizardOption<T>;
  selected: boolean;
  onSelect: (value: T) => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={() => onSelect(option.value)}
      className={`w-full rounded-lg border px-4 py-3 text-left transition-colors ${
        selected
          ? "border-primary bg-primary/5 ring-1 ring-primary"
          : "border-border bg-surface-muted/20 hover:border-primary/50"
      }`}
    >
      <span className="block text-sm font-medium text-foreground">
        {option.label}
      </span>
      <span className="mt-1 block text-xs text-muted-foreground">
        {option.hint}
      </span>
    </button>
  );
}

function TrustToggle({
  option,
  selected,
  onToggle,
}: {
  option: WizardOption<TrustSignalId>;
  selected: boolean;
  onToggle: (value: TrustSignalId) => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={() => onToggle(option.value)}
      className={`w-full rounded-lg border px-4 py-3 text-left transition-colors ${
        selected
          ? "border-primary bg-primary/5 ring-1 ring-primary"
          : "border-border bg-surface-muted/20 hover:border-primary/50"
      }`}
    >
      <span className="block text-sm font-medium text-foreground">
        {option.label}
      </span>
      <span className="mt-1 block text-xs text-muted-foreground">
        {option.hint}
      </span>
    </button>
  );
}

function LocalInfoPreview({
  location,
  hours,
  visitMode,
}: {
  location: string;
  hours: string;
  visitMode: VisitMode | null;
}) {
  const hasContent =
    location.trim().length > 0 ||
    hours.trim().length > 0 ||
    visitMode !== null;
  if (!hasContent) {
    return null;
  }

  const visitLabel =
    visitMode === null
      ? null
      : VISIT_MODE_OPTIONS.find((o) => o.value === visitMode)?.label;

  return (
    <div className="rounded-lg border border-dashed border-border bg-surface-muted/30 px-4 py-3">
      <p className="text-xs font-medium text-foreground">Quick info preview</p>
      <dl className="mt-2 space-y-1 text-xs text-muted-foreground">
        {visitLabel ? (
          <div>
            <dt className="inline font-medium text-foreground">Visits: </dt>
            <dd className="inline">{visitLabel}</dd>
          </div>
        ) : null}
        {location.trim().length > 0 ? (
          <div>
            <dt className="inline font-medium text-foreground">Location: </dt>
            <dd className="inline">{location.trim()}</dd>
          </div>
        ) : null}
        {hours.trim().length > 0 ? (
          <div>
            <dt className="inline font-medium text-foreground">Hours: </dt>
            <dd className="inline">{hours.trim()}</dd>
          </div>
        ) : null}
      </dl>
    </div>
  );
}

export type BranchStepPanelProps = {
  step: BranchStepKey;
  archetypeId: SiteArchetypeId | null;
  state: BranchFormState;
  onChange: (patch: Partial<BranchFormState>) => void;
};

function resolveHoursPreview(state: BranchFormState): string {
  if (state.hoursDeferred) {
    return "";
  }
  return serializeWeeklyHours(state.weeklyHours) ?? "";
}

export function BranchStepPanel({
  step,
  archetypeId,
  state,
  onChange,
}: BranchStepPanelProps) {
  switch (step) {
    case "offerings":
      return (
        <WizardChipInput
          items={state.offerings}
          draft={state.offeringDraft}
          onDraftChange={(value) => onChange({ offeringDraft: value })}
          onAdd={(raw) => {
            const { next, notice } = addChipEntries(
              raw,
              state.offerings,
              MAX_OFFERINGS,
              MAX_OFFERING_LENGTH,
            );
            onChange({
              offerings: next,
              offeringDraft: "",
              offeringNotice: notice,
            });
          }}
          onRemove={(value) =>
            onChange({
              offerings: state.offerings.filter((item) => item !== value),
              offeringNotice: null,
            })
          }
          maxItems={MAX_OFFERINGS}
          maxEntryLength={MAX_OFFERING_LENGTH}
          placeholder="e.g. Kitchen remodels, Bathroom remodels"
          ariaLabel="Add an offering"
          notice={state.offeringNotice}
        />
      );

    case "service-area":
      return (
        <div className="space-y-2">
          <Label htmlFor="serviceArea">Where do you serve customers?</Label>
          <Input
            id="serviceArea"
            value={state.serviceArea}
            maxLength={MAX_SERVICE_AREA_LENGTH}
            placeholder="e.g. Portland metro, on-site across Oregon, remote nationwide"
            onChange={(event) => onChange({ serviceArea: event.target.value })}
          />
          <p className="text-xs text-muted-foreground">
            Optional — skip if you prefer to add this in the editor.
          </p>
        </div>
      );

    case "trust-signals":
      return (
        <div className="space-y-3">
          {TRUST_SIGNAL_OPTIONS.map((option) => (
            <TrustToggle
              key={option.value}
              option={option}
              selected={state.trustSignals.includes(option.value)}
              onToggle={(value) => {
                const next = state.trustSignals.includes(value)
                  ? state.trustSignals.filter((item) => item !== value)
                  : [...state.trustSignals, value];
                onChange({ trustSignals: next });
              }}
            />
          ))}
          <p className="text-xs text-muted-foreground">
            Optional — select any that apply. We never invent credentials.
          </p>
        </div>
      );

    case "contact-method":
      return (
        <div className="space-y-3">
          {CONTACT_METHOD_OPTIONS.map((option) => (
            <OptionCard
              key={option.value}
              option={option}
              selected={state.contactMethod === option.value}
              onSelect={(value) => onChange({ contactMethod: value })}
            />
          ))}
          <p className="text-xs text-muted-foreground">
            Optional — shapes your primary button label. You can change the link in the editor.
          </p>
        </div>
      );

    case "visit-mode":
      return (
        <div className="space-y-3">
          {VISIT_MODE_OPTIONS.map((option) => (
            <OptionCard
              key={option.value}
              option={option}
              selected={state.visitMode === option.value}
              onSelect={(value) => onChange({ visitMode: value })}
            />
          ))}
        </div>
      );

    case "location":
      return (
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="location">Address or service area</Label>
            <Input
              id="location"
              value={state.location}
              maxLength={MAX_LOCATION_LENGTH}
              placeholder="e.g. 123 Main St, Portland — or “Mobile service across the metro”"
              onChange={(event) => onChange({ location: event.target.value })}
            />
            <p className="text-xs text-muted-foreground">
              Optional — a full address is not required for mobile or remote businesses.
            </p>
          </div>
          <LocalInfoPreview
            location={state.location}
            hours={resolveHoursPreview(state)}
            visitMode={state.visitMode}
          />
        </div>
      );

    case "hours":
      return (
        <div className="space-y-4">
          <WizardWeeklyHoursInput
            value={state.weeklyHours}
            deferred={state.hoursDeferred}
            onChange={(weeklyHours) => onChange({ weeklyHours })}
            onDeferredChange={(hoursDeferred) => onChange({ hoursDeferred })}
          />
          <LocalInfoPreview
            location={state.location}
            hours={resolveHoursPreview(state)}
            visitMode={state.visitMode}
          />
        </div>
      );

    case "visit-notes":
      return (
        <div className="space-y-2">
          <Label htmlFor="visitNotes">What should visitors know before coming?</Label>
          <Input
            id="visitNotes"
            value={state.visitNotes}
            maxLength={MAX_VISIT_NOTES_LENGTH}
            placeholder="e.g. Street parking out front, walk-ins welcome after 11am"
            onChange={(event) => onChange({ visitNotes: event.target.value })}
          />
          <p className="text-xs text-muted-foreground">Optional.</p>
        </div>
      );

    case "local-action":
      return (
        <div className="space-y-3">
          {LOCAL_ACTION_OPTIONS.map((option) => (
            <OptionCard
              key={option.value}
              option={option}
              selected={state.localVisitorAction === option.value}
              onSelect={(value) => onChange({ localVisitorAction: value })}
            />
          ))}
        </div>
      );

    case "work-type":
      return (
        <div className="space-y-4">
          <div className="space-y-3">
            {WORK_TYPE_OPTIONS.map((option) => (
              <OptionCard
                key={option.value}
                option={option}
                selected={state.workType === option.value}
                onSelect={(value) =>
                  onChange({
                    workType: value,
                    workTypeCustom: value === "Other" ? state.workTypeCustom : "",
                  })
                }
              />
            ))}
          </div>
          {state.workType === "Other" ? (
            <div className="space-y-2">
              <Label htmlFor="workTypeCustom">Describe your focus</Label>
              <Input
                id="workTypeCustom"
                value={state.workTypeCustom}
                maxLength={MAX_WORK_TYPE_LENGTH}
                placeholder="e.g. Tattoo studio, Wedding photography"
                onChange={(event) =>
                  onChange({ workTypeCustom: event.target.value })
                }
              />
            </div>
          ) : null}
        </div>
      );

    case "specialties":
      return (
        <WizardChipInput
          items={state.specialties}
          draft={state.specialtyDraft}
          onDraftChange={(value) => onChange({ specialtyDraft: value })}
          onAdd={(raw) => {
            const { next, notice } = addChipEntries(
              raw,
              state.specialties,
              MAX_SPECIALTIES,
              MAX_SPECIALTY_LENGTH,
            );
            onChange({
              specialties: next,
              specialtyDraft: "",
              specialtyNotice: notice,
            });
          }}
          onRemove={(value) =>
            onChange({
              specialties: state.specialties.filter((item) => item !== value),
              specialtyNotice: null,
            })
          }
          maxItems={MAX_SPECIALTIES}
          maxEntryLength={MAX_SPECIALTY_LENGTH}
          placeholder="e.g. Brand shoots, Product photography"
          ariaLabel="Add a specialty"
          notice={state.specialtyNotice}
        />
      );

    case "inquiry-method":
      return (
        <div className="space-y-3">
          {INQUIRY_METHOD_OPTIONS.map((option) => (
            <OptionCard
              key={option.value}
              option={option}
              selected={state.inquiryMethod === option.value}
              onSelect={(value) => onChange({ inquiryMethod: value })}
            />
          ))}
        </div>
      );

    case "pricing":
      return (
        <div className="space-y-4">
          <div className="space-y-3">
            {PRICING_DISPLAY_OPTIONS.map((option) => (
              <OptionCard
                key={option.value}
                option={option}
                selected={state.pricingDisplay === option.value}
                onSelect={(value) => onChange({ pricingDisplay: value })}
              />
            ))}
          </div>
          {state.pricingDisplay === "starting-at" ? (
            <div className="space-y-2">
              <Label htmlFor="pricingStartingAt">Starting price</Label>
              <Input
                id="pricingStartingAt"
                value={state.pricingStartingAt}
                maxLength={MAX_PRICING_STARTING_AT_LENGTH}
                placeholder="e.g. $150 per session, from $2,500 per project"
                onChange={(event) =>
                  onChange({ pricingStartingAt: event.target.value })
                }
              />
            </div>
          ) : null}
        </div>
      );

    case "images": {
      const imageCopy = imageUrlFieldCopy(archetypeId);
      return (
        <div className="space-y-4">
          <div className="space-y-3">
            {IMAGE_PLAN_OPTIONS.map((option) => (
              <OptionCard
                key={option.value}
                option={option}
                selected={state.imagePlan === option.value}
                onSelect={(value) => onChange({ imagePlan: value })}
              />
            ))}
          </div>
          {state.imagePlan === "urls" ? (
            <>
              <div className="space-y-2">
                <Label htmlFor="logoImageUrl">{imageCopy.logoLabel}</Label>
                <Input
                  id="logoImageUrl"
                  value={state.logoImageUrl}
                  maxLength={MAX_IMAGE_URL_LENGTH}
                  placeholder={imageCopy.logoPlaceholder}
                  onChange={(event) => onChange({ logoImageUrl: event.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="marketingImageUrls">{imageCopy.chipsLabel}</Label>
                <WizardChipInput
                  items={state.workSampleUrls}
                  draft={state.workSampleUrlDraft}
                  onDraftChange={(value) => onChange({ workSampleUrlDraft: value })}
                  onAdd={(raw) => {
                    const { next, notice } = addChipEntries(
                      raw,
                      state.workSampleUrls,
                      MAX_WORK_SAMPLE_URLS,
                      MAX_IMAGE_URL_LENGTH,
                    );
                    onChange({
                      workSampleUrls: next,
                      workSampleUrlDraft: "",
                      workSampleNotice: notice,
                    });
                  }}
                  onRemove={(value) =>
                    onChange({
                      workSampleUrls: state.workSampleUrls.filter(
                        (item) => item !== value,
                      ),
                      workSampleNotice: null,
                    })
                  }
                  maxItems={MAX_WORK_SAMPLE_URLS}
                  maxEntryLength={MAX_IMAGE_URL_LENGTH}
                  placeholder={imageCopy.chipsPlaceholder}
                  ariaLabel={imageCopy.chipsAriaLabel}
                  notice={state.workSampleNotice}
                />
              </div>
              <p className="text-xs text-muted-foreground">
                We do not upload files yet — paste links you already host. Add images
                in the editor after your site is created.
              </p>
            </>
          ) : null}
          <p className="text-xs text-muted-foreground">
            Optional — file upload is coming later. Nothing is added to your draft
            until you place images in the editor.
          </p>
        </div>
      );
    }

    default:
      return null;
  }
}

export const BRANCH_STEP_COPY: Record<
  BranchStepKey,
  { title: string; description: string }
> = {
  offerings: {
    title: "What do you offer?",
    description:
      "Add your main services or products. Type one and press Enter, or paste a comma-separated list. Optional — you can skip and add them later.",
  },
  "service-area": {
    title: "Where do you serve customers?",
    description:
      "City, region, on-site area, or remote. Optional — add more detail in the editor.",
  },
  "trust-signals": {
    title: "What helps people trust you?",
    description:
      "Select anything that applies. We only use what you choose — never invented credentials.",
  },
  "contact-method": {
    title: "How should customers get started?",
    description:
      "Shapes your primary button label. You will point the button to your real contact details in the editor.",
  },
  "visit-mode": {
    title: "Do customers visit you in person?",
    description:
      "This shapes how your homepage welcomes visitors.",
  },
  location: {
    title: "What is your address or service area?",
    description:
      "A full street address is not required for mobile or appointment-only businesses.",
  },
  hours: {
    title: "What are your hours?",
    description:
      "Set hours by day, mark days closed, or choose Add later. You can refine this in the editor.",
  },
  "visit-notes": {
    title: "What should visitors know before coming?",
    description:
      "Parking, walk-ins, appointments — anything that helps first-time visitors.",
  },
  "local-action": {
    title: "What should visitors do first?",
    description:
      "Your primary action shapes the main button on the homepage.",
  },
  "work-type": {
    title: "What kind of work do you show?",
    description: "Pick the closest match to your studio or practice.",
  },
  specialties: {
    title: "What project types do you want more of?",
    description:
      "Optional — helps personalize your draft. Add chips one at a time or paste a comma-separated list.",
  },
  "inquiry-method": {
    title: "How should people inquire?",
    description:
      "We shape the button label honestly — you add the real link or contact details in the editor.",
  },
  pricing: {
    title: "Do you want to show pricing?",
    description:
      "We never invent prices. Choose how pricing should appear in your starter copy.",
  },
  images: {
    title: "Do you have images to add?",
    description:
      "Optional logos, product shots, work samples, or lifestyle photos. File upload is not available yet — paste links or skip and add images in the editor.",
  },
};

export function canContinueBranchStep(
  step: BranchStepKey,
  state: BranchFormState,
): boolean {
  switch (step) {
    case "offerings":
    case "service-area":
    case "trust-signals":
    case "contact-method":
    case "location":
    case "hours":
    case "visit-notes":
    case "specialties":
    case "images":
      return true;
    case "visit-mode":
      return state.visitMode !== null;
    case "local-action":
      return state.localVisitorAction !== null;
    case "work-type":
      if (state.workType === null) {
        return false;
      }
      if (state.workType === "Other") {
        return state.workTypeCustom.trim().length > 0;
      }
      return true;
    case "inquiry-method":
      return state.inquiryMethod !== null;
    case "pricing":
      if (state.pricingDisplay === null) {
        return false;
      }
      if (state.pricingDisplay === "starting-at") {
        return state.pricingStartingAt.trim().length > 0;
      }
      return true;
    default:
      return true;
  }
}

export function buildBranchPayload(state: BranchFormState): Pick<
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
  const workType =
    state.workType === "Other"
      ? state.workTypeCustom.trim() || null
      : state.workType;

  const hoursSerialized = state.hoursDeferred
    ? null
    : serializeWeeklyHours(state.weeklyHours);

  return {
    offerings: state.offerings,
    serviceArea: state.serviceArea.trim() || null,
    trustSignals: state.trustSignals,
    contactMethod: state.contactMethod,
    visitMode: state.visitMode,
    location: state.location.trim() || null,
    hours: hoursSerialized?.slice(0, MAX_HOURS_LENGTH) ?? null,
    visitNotes: state.visitNotes.trim() || null,
    localVisitorAction: state.localVisitorAction,
    workType,
    specialties: state.specialties,
    inquiryMethod: state.inquiryMethod,
    pricingDisplay: state.pricingDisplay,
    pricingStartingAt:
      state.pricingDisplay === "starting-at"
        ? state.pricingStartingAt.trim() || null
        : null,
    imagePlan: state.imagePlan,
    logoImageUrl: state.logoImageUrl.trim() || null,
    workSampleUrls: state.workSampleUrls,
  };
}

export type BranchReviewRow = {
  step: BranchStepKey;
  label: string;
  value: string;
};

export function branchReviewRows(
  branchSteps: readonly BranchStepKey[],
  state: BranchFormState,
): BranchReviewRow[] {
  return branchSteps.map((step) => {
    switch (step) {
      case "offerings":
        return {
          step,
          label: "Offerings",
          value:
            state.offerings.length > 0 ? state.offerings.join(", ") : "None added",
        };
      case "service-area":
        return {
          step,
          label: "Service area",
          value: state.serviceArea.trim() || "Not added",
        };
      case "trust-signals":
        return {
          step,
          label: "Trust signals",
          value: labelForTrustSignals(state.trustSignals),
        };
      case "contact-method":
        return {
          step,
          label: "Contact method",
          value: labelForEnumOption(CONTACT_METHOD_OPTIONS, state.contactMethod),
        };
      case "visit-mode":
        return {
          step,
          label: "Visits",
          value: labelForEnumOption(VISIT_MODE_OPTIONS, state.visitMode),
        };
      case "location":
        return {
          step,
          label: "Location",
          value: state.location.trim() || "Not added",
        };
      case "hours":
        return {
          step,
          label: "Hours",
          value: state.hoursDeferred
            ? "Add later"
            : resolveHoursPreview(state) || "Not added",
        };
      case "visit-notes":
        return {
          step,
          label: "Visit info",
          value: state.visitNotes.trim() || "Not added",
        };
      case "local-action":
        return {
          step,
          label: "First action",
          value: labelForEnumOption(
            LOCAL_ACTION_OPTIONS,
            state.localVisitorAction,
          ),
        };
      case "work-type": {
        const workType =
          state.workType === "Other"
            ? state.workTypeCustom.trim()
            : (state.workType ?? "");
        return {
          step,
          label: "Work type",
          value: workType || "Not chosen",
        };
      }
      case "specialties":
        return {
          step,
          label: "Specialties",
          value:
            state.specialties.length > 0
              ? state.specialties.join(", ")
              : "None added",
        };
      case "inquiry-method":
        return {
          step,
          label: "Inquiries",
          value: labelForEnumOption(INQUIRY_METHOD_OPTIONS, state.inquiryMethod),
        };
      case "pricing":
        return {
          step,
          label: "Pricing",
          value:
            state.pricingDisplay === "starting-at" && state.pricingStartingAt.trim()
              ? `${labelForEnumOption(PRICING_DISPLAY_OPTIONS, state.pricingDisplay)} (${state.pricingStartingAt.trim()})`
              : labelForEnumOption(PRICING_DISPLAY_OPTIONS, state.pricingDisplay),
        };
      case "images": {
        const planLabel = labelForEnumOption(IMAGE_PLAN_OPTIONS, state.imagePlan);
        const urlParts: string[] = [];
        if (state.logoImageUrl.trim()) {
          urlParts.push("logo URL saved");
        }
        if (state.workSampleUrls.length > 0) {
          urlParts.push(`${state.workSampleUrls.length} image URL(s)`);
        }
        if (state.imagePlan === "urls" && urlParts.length > 0) {
          return {
            step,
            label: "Images",
            value: `${planLabel} — ${urlParts.join(", ")} for editor`,
          };
        }
        return { step, label: "Images", value: planLabel };
      }
      default:
        return { step, label: step, value: "—" };
    }
  });
}
