"use client";

import { useMemo, useState } from "react";

import { Button } from "@atlasfront/core/components/ui/button";
import { FormMessage } from "@atlasfront/core/components/ui/form-message";
import { Input } from "@atlasfront/core/components/ui/input";
import { Label } from "@atlasfront/core/components/ui/label";

import {
  getSiteArchetype,
  SITE_ARCHETYPE_LIST,
} from "@/platform/onboarding/site-archetypes";
import { recommendArchetype } from "@/platform/onboarding/recommend-archetype";
import {
  archetypeSupportsOfferings,
  MAX_OFFERINGS,
  MAX_OFFERING_LENGTH,
  type OnboardingAnswers,
  type OnboardingProofAvailability,
  type OnboardingSiteType,
  type OnboardingVisitorGoal,
  type SiteArchetypeId,
} from "@/platform/onboarding/onboarding-types";
import {
  labelForOption,
  PROOF_OPTIONS,
  SITE_TYPE_OPTIONS,
  VISITOR_GOAL_OPTIONS,
  type WizardOption,
} from "@/platform/onboarding/wizard/wizard-content";

export type OnboardingWizardMode = "create" | "reapply";

export type OnboardingWizardProps = {
  mode?: OnboardingWizardMode;
  /** Prefills step 1 when re-applying setup to an existing site. */
  initialBusinessName?: string;
  /** Exit link target (defaults to /app). */
  exitHref?: string;
  onSubmit: (payload: OnboardingAnswers) => Promise<{ error: string } | void>;
};

type StepKey =
  | "name"
  | "type"
  | "goal"
  | "structure"
  | "offerings"
  | "proof"
  | "review";

const STEP_TITLES: Record<StepKey, string> = {
  name: "Name",
  type: "Type",
  goal: "Goal",
  structure: "Structure",
  offerings: "Offerings",
  proof: "Proof",
  review: "Review",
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

function StepHeader({
  position,
  total,
  stepKey,
  title,
  description,
}: {
  position: number;
  total: number;
  stepKey: StepKey;
  title: string;
  description: string;
}) {
  return (
    <div className="space-y-2">
      <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
        Step {position + 1} of {total} · {STEP_TITLES[stepKey]}
      </p>
      <h1 className="text-2xl font-semibold tracking-tight text-foreground">
        {title}
      </h1>
      <p className="text-sm text-muted-foreground">{description}</p>
    </div>
  );
}

export function OnboardingWizard({
  mode = "create",
  initialBusinessName = "",
  exitHref = "/app",
  onSubmit,
}: OnboardingWizardProps) {
  const isReapply = mode === "reapply";
  const [stepIndex, setStepIndex] = useState(0);
  const [businessName, setBusinessName] = useState(initialBusinessName);
  const [siteType, setSiteType] = useState<OnboardingSiteType | null>(null);
  const [visitorGoal, setVisitorGoal] = useState<OnboardingVisitorGoal | null>(
    null,
  );
  const [chosenArchetype, setChosenArchetype] =
    useState<SiteArchetypeId | null>(null);
  const [offerings, setOfferings] = useState<string[]>([]);
  const [offeringDraft, setOfferingDraft] = useState("");
  const [offeringNotice, setOfferingNotice] = useState<string | null>(null);
  const [proof, setProof] = useState<OnboardingProofAvailability | null>(null);
  const [reapplyConfirmed, setReapplyConfirmed] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [visited, setVisited] = useState<StepKey[]>(["name"]);

  const recommendation = useMemo(() => {
    if (!siteType || !visitorGoal) {
      return null;
    }
    return recommendArchetype(siteType, visitorGoal);
  }, [siteType, visitorGoal]);

  const selectedArchetype: SiteArchetypeId | null =
    chosenArchetype ?? recommendation?.recommendedId ?? null;

  const showOfferings =
    selectedArchetype !== null && archetypeSupportsOfferings(selectedArchetype);

  // Steps are dynamic: the offerings branch only appears for offering-led structures.
  const steps = useMemo<StepKey[]>(() => {
    const base: StepKey[] = ["name", "type", "goal", "structure"];
    if (showOfferings) {
      base.push("offerings");
    }
    base.push("proof", "review");
    return base;
  }, [showOfferings]);

  const total = steps.length;
  const safeIndex = Math.min(stepIndex, total - 1);
  const currentStep = steps[safeIndex];
  const trimmedName = businessName.trim();

  function markVisited(key: StepKey) {
    setVisited((current) =>
      current.includes(key) ? current : [...current, key],
    );
  }

  function goNext() {
    setError(null);
    const nextIndex = Math.min(safeIndex + 1, total - 1);
    markVisited(steps[nextIndex]);
    setStepIndex(nextIndex);
  }

  function goBack() {
    setError(null);
    setStepIndex(Math.max(safeIndex - 1, 0));
  }

  function jumpTo(key: StepKey) {
    const index = steps.indexOf(key);
    if (index >= 0) {
      setError(null);
      setStepIndex(index);
    }
  }

  function handleSiteType(value: OnboardingSiteType) {
    setSiteType(value);
    setChosenArchetype(null);
  }

  function handleVisitorGoal(value: OnboardingVisitorGoal) {
    setVisitorGoal(value);
    setChosenArchetype(null);
  }

  // Accepts a single entry or comma-separated list (e.g. paste "a, b, c").
  function addOfferings(rawInput: string) {
    const candidates = rawInput
      .split(",")
      .map((value) => value.trim().slice(0, MAX_OFFERING_LENGTH))
      .filter((value) => value.length > 0);
    if (candidates.length === 0) {
      return;
    }

    const next = [...offerings];
    let duplicates = 0;
    let capped = false;
    for (const candidate of candidates) {
      if (next.length >= MAX_OFFERINGS) {
        capped = true;
        break;
      }
      if (next.some((item) => item.toLowerCase() === candidate.toLowerCase())) {
        duplicates += 1;
        continue;
      }
      next.push(candidate);
    }

    setOfferings(next);
    setOfferingDraft("");

    const notes: string[] = [];
    if (duplicates > 0) {
      notes.push(
        `${duplicates} duplicate${duplicates > 1 ? "s" : ""} skipped`,
      );
    }
    if (capped) {
      notes.push(`limit of ${MAX_OFFERINGS} reached`);
    }
    setOfferingNotice(notes.length > 0 ? notes.join(" · ") : null);
  }

  function removeOffering(value: string) {
    setOfferings((current) => current.filter((item) => item !== value));
    setOfferingNotice(null);
  }

  const canContinue = (() => {
    switch (currentStep) {
      case "name":
        return trimmedName.length > 0;
      case "type":
        return siteType !== null;
      case "goal":
        return visitorGoal !== null;
      case "structure":
        return selectedArchetype !== null;
      case "offerings":
        return true; // optional — users can skip
      case "proof":
        return proof !== null;
      default:
        return true;
    }
  })();

  async function handleSubmit() {
    if (
      !siteType ||
      !visitorGoal ||
      !selectedArchetype ||
      !proof ||
      trimmedName.length === 0
    ) {
      setError("Please complete every step before continuing.");
      return;
    }

    if (isReapply && !reapplyConfirmed) {
      setError("Confirm that you understand your homepage draft will be replaced.");
      return;
    }

    setSubmitting(true);
    setError(null);
    try {
      const result = await onSubmit({
        businessName: trimmedName,
        siteType,
        visitorGoal,
        archetypeId: selectedArchetype,
        proof,
        offerings: showOfferings ? offerings : [],
      });
      if (result?.error) {
        setError(result.error);
        setSubmitting(false);
      }
      // On success the server action redirects to the editor.
    } catch {
      setError("Could not create your site. Please try again.");
      setSubmitting(false);
    }
  }

  return (
    <div className="mx-auto max-w-xl space-y-8">
      <div className="space-y-3">
        <div className="flex items-start justify-between gap-3">
          <nav
            aria-label="Setup steps"
            className="flex flex-wrap gap-1.5"
          >
            {steps.map((key, index) => {
              const isCurrent = index === safeIndex;
              const isVisited = visited.includes(key);
              const navigable = isVisited && !isCurrent;
              return (
                <button
                  key={key}
                  type="button"
                  disabled={!navigable}
                  aria-current={isCurrent ? "step" : undefined}
                  onClick={() => jumpTo(key)}
                  className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors ${
                    isCurrent
                      ? "bg-primary text-primary-foreground"
                      : navigable
                        ? "bg-surface-muted text-foreground hover:bg-surface-muted/70"
                        : "bg-surface-muted/40 text-muted-foreground"
                  }`}
                >
                  {index + 1}. {STEP_TITLES[key]}
                </button>
              );
            })}
          </nav>
          <Button
            variant="ghost"
            href={exitHref}
            className="h-8 shrink-0 px-2 text-xs"
          >
            Exit
          </Button>
        </div>
        <div
          className="h-1.5 w-full overflow-hidden rounded-full bg-surface-muted"
          role="progressbar"
          aria-valuemin={1}
          aria-valuemax={total}
          aria-valuenow={safeIndex + 1}
        >
          <div
            className="h-full rounded-full bg-primary transition-all"
            style={{ width: `${((safeIndex + 1) / total) * 100}%` }}
          />
        </div>
      </div>

      {currentStep === "name" ? (
        <div className="space-y-6">
          <StepHeader
            position={safeIndex}
            total={total}
            stepKey="name"
            title="What's your business or project called?"
            description="This becomes your site name and the first headline. You can change it anytime."
          />
          <div className="space-y-2">
            <Label htmlFor="businessName">Business or project name</Label>
            <Input
              id="businessName"
              value={businessName}
              maxLength={80}
              autoComplete="off"
              placeholder="e.g. Harbor & Pine"
              onChange={(event) => setBusinessName(event.target.value)}
            />
          </div>
        </div>
      ) : null}

      {currentStep === "type" ? (
        <div className="space-y-6">
          <StepHeader
            position={safeIndex}
            total={total}
            stepKey="type"
            title="What are you making?"
            description="Pick the closest match. We use this to recommend a starting structure — you can switch later."
          />
          <div className="space-y-3">
            {SITE_TYPE_OPTIONS.map((option) => (
              <OptionCard
                key={option.value}
                option={option}
                selected={siteType === option.value}
                onSelect={handleSiteType}
              />
            ))}
          </div>
        </div>
      ) : null}

      {currentStep === "goal" ? (
        <div className="space-y-6">
          <StepHeader
            position={safeIndex}
            total={total}
            stepKey="goal"
            title="What should visitors do first?"
            description="Your most important visitor action shapes the whole homepage."
          />
          <div className="space-y-3">
            {VISITOR_GOAL_OPTIONS.map((option) => (
              <OptionCard
                key={option.value}
                option={option}
                selected={visitorGoal === option.value}
                onSelect={handleVisitorGoal}
              />
            ))}
          </div>
        </div>
      ) : null}

      {currentStep === "structure" && recommendation ? (
        <div className="space-y-6">
          <StepHeader
            position={safeIndex}
            total={total}
            stepKey="structure"
            title="Here's the structure we recommend"
            description={recommendation.reason}
          />
          <div className="space-y-3">
            {SITE_ARCHETYPE_LIST.map((archetype) => {
              const isRecommended =
                archetype.id === recommendation.recommendedId;
              const isSelected = selectedArchetype === archetype.id;
              return (
                <button
                  key={archetype.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setChosenArchetype(archetype.id)}
                  className={`w-full rounded-lg border px-4 py-3 text-left transition-colors ${
                    isSelected
                      ? "border-primary bg-primary/5 ring-1 ring-primary"
                      : "border-border bg-surface-muted/20 hover:border-primary/50"
                  }`}
                >
                  <span className="flex items-center justify-between gap-2">
                    <span className="text-sm font-medium text-foreground">
                      {archetype.label}
                    </span>
                    {isRecommended ? (
                      <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-primary">
                        Recommended
                      </span>
                    ) : null}
                  </span>
                  <span className="mt-1 block text-xs text-muted-foreground">
                    {archetype.tagline}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      ) : null}

      {currentStep === "offerings" ? (
        <div className="space-y-6">
          <StepHeader
            position={safeIndex}
            total={total}
            stepKey="offerings"
            title="What do you offer?"
            description="Add your main services or products. Type one and press Enter, or paste a comma-separated list. This is optional — you can skip and add them later."
          />
          <div className="space-y-3">
            <div className="flex gap-2">
              <Input
                value={offeringDraft}
                maxLength={400}
                placeholder="e.g. Kitchen remodels, Bathroom remodels"
                aria-label="Add an offering"
                onChange={(event) => setOfferingDraft(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    event.preventDefault();
                    addOfferings(offeringDraft);
                  }
                }}
              />
              <Button
                type="button"
                variant="outline"
                onClick={() => addOfferings(offeringDraft)}
                disabled={
                  offeringDraft.trim().length === 0 ||
                  offerings.length >= MAX_OFFERINGS
                }
              >
                Add
              </Button>
            </div>
            <p className="text-xs text-muted-foreground">
              {offerings.length} of {MAX_OFFERINGS} added.
              {offeringNotice ? (
                <span className="ml-2 text-amber-700">{offeringNotice}</span>
              ) : null}
            </p>
            {offerings.length > 0 ? (
              <ul className="flex flex-wrap gap-2">
                {offerings.map((item) => (
                  <li key={item}>
                    <button
                      type="button"
                      onClick={() => removeOffering(item)}
                      className="inline-flex items-center gap-1 rounded-full border border-border bg-surface-muted/30 px-3 py-1 text-xs text-foreground hover:border-primary/50"
                      aria-label={`Remove ${item}`}
                    >
                      {item}
                      <span aria-hidden="true" className="text-muted-foreground">
                        ×
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </div>
      ) : null}

      {currentStep === "proof" ? (
        <div className="space-y-6">
          <StepHeader
            position={safeIndex}
            total={total}
            stepKey="proof"
            title="Do you have real customer testimonials?"
            description="We never invent reviews. We only add a testimonials section if you have real ones to use."
          />
          <div className="space-y-3">
            {PROOF_OPTIONS.map((option) => (
              <OptionCard
                key={option.value}
                option={option}
                selected={proof === option.value}
                onSelect={setProof}
              />
            ))}
          </div>
        </div>
      ) : null}

      {currentStep === "review" && selectedArchetype ? (
        <div className="space-y-6">
          <StepHeader
            position={safeIndex}
            total={total}
            stepKey="review"
            title="Check your answers"
            description={
              isReapply
                ? "Review your choices. Applying them replaces your current homepage draft. Your published snapshot stays unchanged until you publish again."
                : "Review your choices, then create your editable draft. Nothing is published yet."
            }
          />
          <dl className="divide-y divide-border rounded-lg border border-border">
            <ReviewRow
              label="Name"
              value={trimmedName || "Not chosen"}
              onEdit={() => jumpTo("name")}
            />
            <ReviewRow
              label="Making"
              value={labelForOption(SITE_TYPE_OPTIONS, siteType)}
              onEdit={() => jumpTo("type")}
            />
            <ReviewRow
              label="Visitor goal"
              value={labelForOption(VISITOR_GOAL_OPTIONS, visitorGoal)}
              onEdit={() => jumpTo("goal")}
            />
            <ReviewRow
              label="Structure"
              value={getSiteArchetype(selectedArchetype).label}
              onEdit={() => jumpTo("structure")}
            />
            {showOfferings ? (
              <ReviewRow
                label="Offerings"
                value={
                  offerings.length > 0 ? offerings.join(", ") : "None added"
                }
                onEdit={() => jumpTo("offerings")}
              />
            ) : null}
            <ReviewRow
              label="Testimonials"
              value={labelForOption(PROOF_OPTIONS, proof)}
              onEdit={() => jumpTo("proof")}
            />
          </dl>

          <div className="rounded-lg border border-dashed border-border bg-surface-muted/30 px-4 py-3">
            <p className="text-xs font-medium text-foreground">
              Your homepage will include:
            </p>
            <ul className="mt-2 space-y-1 text-xs text-muted-foreground">
              {getSiteArchetype(selectedArchetype).pageSummary.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </div>

          {isReapply ? (
            <label className="flex cursor-pointer items-start gap-3 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm">
              <input
                type="checkbox"
                className="mt-0.5"
                checked={reapplyConfirmed}
                onChange={(event) => setReapplyConfirmed(event.target.checked)}
              />
              <span className="text-foreground">
                I understand these changes replace my current homepage draft.
                Other pages, my site slug, and any published snapshot stay as
                they are until I publish again.
              </span>
            </label>
          ) : null}
        </div>
      ) : null}

      {error ? <FormMessage tone="error">{error}</FormMessage> : null}

      <div className="flex items-center justify-between gap-3">
        {safeIndex > 0 ? (
          <Button
            type="button"
            variant="outline"
            onClick={goBack}
            disabled={submitting}
          >
            Back
          </Button>
        ) : (
          <span aria-hidden="true" />
        )}

        {currentStep !== "review" ? (
          <Button type="button" onClick={goNext} disabled={!canContinue}>
            Continue
          </Button>
        ) : (
          <Button
            type="button"
            onClick={handleSubmit}
            disabled={submitting || (isReapply && !reapplyConfirmed)}
          >
            {submitting
              ? isReapply
                ? "Applying changes…"
                : "Creating your site…"
              : isReapply
                ? "Replace homepage draft"
                : "Create my site"}
          </Button>
        )}
      </div>
    </div>
  );
}

function ReviewRow({
  label,
  value,
  onEdit,
}: {
  label: string;
  value: string;
  onEdit: () => void;
}) {
  return (
    <div className="flex items-center justify-between gap-3 px-4 py-3">
      <div className="min-w-0">
        <dt className="text-[10px] uppercase tracking-wide text-muted-foreground">
          {label}
        </dt>
        <dd className="truncate text-sm text-foreground">{value}</dd>
      </div>
      <button
        type="button"
        onClick={onEdit}
        className="shrink-0 text-xs font-medium text-primary hover:underline"
      >
        Change
      </button>
    </div>
  );
}
