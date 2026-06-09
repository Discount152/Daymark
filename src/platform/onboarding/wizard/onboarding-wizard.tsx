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
import type {
  OnboardingAnswers,
  OnboardingProofAvailability,
  OnboardingSiteType,
  OnboardingVisitorGoal,
  SiteArchetypeId,
} from "@/platform/onboarding/onboarding-types";
import {
  labelForOption,
  PROOF_OPTIONS,
  SITE_TYPE_OPTIONS,
  VISITOR_GOAL_OPTIONS,
  type WizardOption,
} from "@/platform/onboarding/wizard/wizard-content";

export type CreateSiteAction = (
  payload: OnboardingAnswers,
) => Promise<{ error: string } | void>;

export type OnboardingWizardProps = {
  onCreateSite: CreateSiteAction;
};

const STEP_LABELS = [
  "Name",
  "Type",
  "Goal",
  "Structure",
  "Proof",
  "Review",
] as const;

const TOTAL_STEPS = STEP_LABELS.length;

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
  step,
  title,
  description,
}: {
  step: number;
  title: string;
  description: string;
}) {
  return (
    <div className="space-y-2">
      <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
        Step {step + 1} of {TOTAL_STEPS} · {STEP_LABELS[step]}
      </p>
      <h1 className="text-2xl font-semibold tracking-tight text-foreground">
        {title}
      </h1>
      <p className="text-sm text-muted-foreground">{description}</p>
    </div>
  );
}

export function OnboardingWizard({ onCreateSite }: OnboardingWizardProps) {
  const [stepIndex, setStepIndex] = useState(0);
  const [businessName, setBusinessName] = useState("");
  const [siteType, setSiteType] = useState<OnboardingSiteType | null>(null);
  const [visitorGoal, setVisitorGoal] = useState<OnboardingVisitorGoal | null>(
    null,
  );
  const [chosenArchetype, setChosenArchetype] =
    useState<SiteArchetypeId | null>(null);
  const [proof, setProof] = useState<OnboardingProofAvailability | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const recommendation = useMemo(() => {
    if (!siteType || !visitorGoal) {
      return null;
    }
    return recommendArchetype(siteType, visitorGoal);
  }, [siteType, visitorGoal]);

  const selectedArchetype: SiteArchetypeId | null =
    chosenArchetype ?? recommendation?.recommendedId ?? null;

  const trimmedName = businessName.trim();

  function goNext() {
    setError(null);
    setStepIndex((index) => Math.min(index + 1, TOTAL_STEPS - 1));
  }

  function goBack() {
    setError(null);
    setStepIndex((index) => Math.max(index - 1, 0));
  }

  function handleSiteType(value: OnboardingSiteType) {
    setSiteType(value);
    setChosenArchetype(null);
  }

  function handleVisitorGoal(value: OnboardingVisitorGoal) {
    setVisitorGoal(value);
    setChosenArchetype(null);
  }

  const canContinue = (() => {
    switch (stepIndex) {
      case 0:
        return trimmedName.length > 0;
      case 1:
        return siteType !== null;
      case 2:
        return visitorGoal !== null;
      case 3:
        return selectedArchetype !== null;
      case 4:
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
      setError("Please complete every step before creating your site.");
      return;
    }

    setSubmitting(true);
    setError(null);
    try {
      const result = await onCreateSite({
        businessName: trimmedName,
        siteType,
        visitorGoal,
        archetypeId: selectedArchetype,
        proof,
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
      <div
        className="h-1.5 w-full overflow-hidden rounded-full bg-surface-muted"
        role="progressbar"
        aria-valuemin={1}
        aria-valuemax={TOTAL_STEPS}
        aria-valuenow={stepIndex + 1}
      >
        <div
          className="h-full rounded-full bg-primary transition-all"
          style={{ width: `${((stepIndex + 1) / TOTAL_STEPS) * 100}%` }}
        />
      </div>

      {stepIndex === 0 ? (
        <div className="space-y-6">
          <StepHeader
            step={0}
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

      {stepIndex === 1 ? (
        <div className="space-y-6">
          <StepHeader
            step={1}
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

      {stepIndex === 2 ? (
        <div className="space-y-6">
          <StepHeader
            step={2}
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

      {stepIndex === 3 && recommendation ? (
        <div className="space-y-6">
          <StepHeader
            step={3}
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

      {stepIndex === 4 ? (
        <div className="space-y-6">
          <StepHeader
            step={4}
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

      {stepIndex === 5 && selectedArchetype ? (
        <div className="space-y-6">
          <StepHeader
            step={5}
            title="Check your answers"
            description="Review your choices, then create your editable draft. Nothing is published yet."
          />
          <dl className="divide-y divide-border rounded-lg border border-border">
            <ReviewRow
              label="Name"
              value={trimmedName || "Not chosen"}
              onEdit={() => setStepIndex(0)}
            />
            <ReviewRow
              label="Making"
              value={labelForOption(SITE_TYPE_OPTIONS, siteType)}
              onEdit={() => setStepIndex(1)}
            />
            <ReviewRow
              label="Visitor goal"
              value={labelForOption(VISITOR_GOAL_OPTIONS, visitorGoal)}
              onEdit={() => setStepIndex(2)}
            />
            <ReviewRow
              label="Structure"
              value={getSiteArchetype(selectedArchetype).label}
              onEdit={() => setStepIndex(3)}
            />
            <ReviewRow
              label="Testimonials"
              value={labelForOption(PROOF_OPTIONS, proof)}
              onEdit={() => setStepIndex(4)}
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
        </div>
      ) : null}

      {error ? <FormMessage tone="error">{error}</FormMessage> : null}

      <div className="flex items-center justify-between gap-3">
        {stepIndex > 0 ? (
          <Button
            type="button"
            variant="outline"
            onClick={goBack}
            disabled={submitting}
          >
            Back
          </Button>
        ) : (
          <Button variant="ghost" href="/app">
            Cancel
          </Button>
        )}

        {stepIndex < TOTAL_STEPS - 1 ? (
          <Button type="button" onClick={goNext} disabled={!canContinue}>
            Continue
          </Button>
        ) : (
          <Button type="button" onClick={handleSubmit} disabled={submitting}>
            {submitting ? "Creating your site…" : "Create my site"}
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
