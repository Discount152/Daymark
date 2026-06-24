"use client";

import { useMemo, useState } from "react";

import { Button } from "@atlasfront/core/components/ui/button";
import { FormMessage } from "@atlasfront/core/components/ui/form-message";
import { Input } from "@atlasfront/core/components/ui/input";
import { Label } from "@atlasfront/core/components/ui/label";

import { getArchetypePageSummary } from "@/platform/onboarding/archetype-draft-profiles";
import {
  getSiteArchetype,
  SITE_ARCHETYPE_LIST,
} from "@/platform/onboarding/site-archetypes";
import { recommendArchetype } from "@/platform/onboarding/recommend-archetype";
import {
  isTemplateSelectedSetupMode,
  resolveWizardSelectedArchetype,
} from "@/platform/onboarding/resolve-wizard-archetype";
import {
  type OnboardingAnswers,
  type OnboardingProofAvailability,
  type OnboardingSiteType,
  type OnboardingVisitorGoal,
  type SiteArchetypeId,
} from "@/platform/onboarding/onboarding-types";
import {
  BRANCH_STEP_LABELS,
  buildWizardStepSequence,
  getBranchStepsForArchetype,
  type WizardStepKey,
} from "@/platform/onboarding/wizard/get-wizard-branch-steps";
import {
  BRANCH_STEP_COPY,
  BranchStepPanel,
  INITIAL_BRANCH_FORM_STATE,
  branchReviewRows,
  buildBranchPayload,
  canContinueBranchStep,
  type BranchFormState,
} from "@/platform/onboarding/wizard/wizard-branch-panels";
import {
  labelForOption,
  PROOF_OPTIONS,
  SITE_TYPE_OPTIONS,
  VISITOR_GOAL_OPTIONS,
  type WizardOption,
} from "@/platform/onboarding/wizard/wizard-content";
import { getPublicTemplateTitle } from "@/content/pages/templates.content";

export type OnboardingWizardMode = "create" | "reapply";

export type OnboardingWizardProps = {
  mode?: OnboardingWizardMode;
  /** Prefills step 1 when re-applying setup to an existing site. */
  initialBusinessName?: string;
  /** When set, setup respects this template instead of auto-recommending another. */
  initialArchetypeId?: SiteArchetypeId | null;
  /** Exit link target (defaults to /app). */
  exitHref?: string;
  onSubmit: (payload: OnboardingAnswers) => Promise<{ error: string } | void>;
};

const STEP_TITLES: Record<WizardStepKey, string> = {
  name: "Name",
  type: "Type",
  goal: "Goal",
  structure: "Structure",
  proof: "Proof",
  review: "Review",
  ...BRANCH_STEP_LABELS,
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
  stepKey: WizardStepKey;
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

function isBranchStep(step: WizardStepKey): step is keyof typeof BRANCH_STEP_COPY {
  return step in BRANCH_STEP_COPY;
}

export function OnboardingWizard({
  mode = "create",
  initialBusinessName = "",
  initialArchetypeId = null,
  exitHref = "/app",
  onSubmit,
}: OnboardingWizardProps) {
  const isReapply = mode === "reapply";
  const templateFromUrl = initialArchetypeId;
  const isTemplateSelectedMode = isTemplateSelectedSetupMode(templateFromUrl);
  const [stepIndex, setStepIndex] = useState(0);
  const [businessName, setBusinessName] = useState(initialBusinessName);
  const [siteType, setSiteType] = useState<OnboardingSiteType | null>(null);
  const [visitorGoal, setVisitorGoal] = useState<OnboardingVisitorGoal | null>(
    null,
  );
  const [chosenArchetype, setChosenArchetype] =
    useState<SiteArchetypeId | null>(null);
  const [branchState, setBranchState] = useState<BranchFormState>(
    INITIAL_BRANCH_FORM_STATE,
  );
  const [proof, setProof] = useState<OnboardingProofAvailability | null>(null);
  const [reapplyConfirmed, setReapplyConfirmed] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [visited, setVisited] = useState<WizardStepKey[]>(["name"]);

  const recommendation = useMemo(() => {
    if (!siteType || !visitorGoal) {
      return null;
    }
    return recommendArchetype(siteType, visitorGoal);
  }, [siteType, visitorGoal]);

  const selectedArchetype: SiteArchetypeId | null = resolveWizardSelectedArchetype({
    chosenArchetype,
    templateFromUrl,
    recommendedId: recommendation?.recommendedId ?? null,
  });

  const steps = useMemo(
    () => buildWizardStepSequence(selectedArchetype),
    [selectedArchetype],
  );

  const branchSteps = selectedArchetype
    ? getBranchStepsForArchetype(selectedArchetype)
    : [];

  const total = steps.length;
  const safeIndex = Math.min(stepIndex, total - 1);
  const currentStep = steps[safeIndex];
  const trimmedName = businessName.trim();

  function patchBranchState(patch: Partial<BranchFormState>) {
    setBranchState((current) => ({ ...current, ...patch }));
  }

  function resetBranchState() {
    setBranchState(INITIAL_BRANCH_FORM_STATE);
  }

  function markVisited(key: WizardStepKey) {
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

  function jumpTo(key: WizardStepKey) {
    const index = steps.indexOf(key);
    if (index >= 0) {
      setError(null);
      setStepIndex(index);
    }
  }

  function handleSiteType(value: OnboardingSiteType) {
    setSiteType(value);
    if (!isTemplateSelectedMode) {
      setChosenArchetype(null);
    }
    resetBranchState();
  }

  function handleVisitorGoal(value: OnboardingVisitorGoal) {
    setVisitorGoal(value);
    if (!isTemplateSelectedMode) {
      setChosenArchetype(null);
    }
    resetBranchState();
  }

  function handleArchetypeSelect(id: SiteArchetypeId) {
    if (id !== selectedArchetype) {
      resetBranchState();
    }
    setChosenArchetype(id);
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
      case "proof":
        return proof !== null;
      case "review":
        return true;
      default:
        if (isBranchStep(currentStep)) {
          return canContinueBranchStep(currentStep, branchState);
        }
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
        ...buildBranchPayload(branchState),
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

  const branchReview = branchReviewRows(branchSteps, branchState);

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

      {isTemplateSelectedMode && templateFromUrl ? (
        <div className="rounded-lg border border-primary/20 bg-primary/5 px-4 py-3 text-sm">
          <p className="font-medium text-foreground">
            You chose {getPublicTemplateTitle(templateFromUrl)}.
          </p>
          <p className="mt-1 text-muted-foreground">
            We&apos;ll use it as your starting point and shape it around your answers.
            You can switch starting points before creating your draft.
          </p>
        </div>
      ) : null}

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
            description={
              isTemplateSelectedMode
                ? "Pick the closest match. Your answers personalize the starting point you chose."
                : "Pick the closest match. We use this to recommend a starting structure — you can switch later."
            }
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
            description={
              isTemplateSelectedMode
                ? "Your answers personalize this starting point — they do not replace the template you chose."
                : "Your most important visitor action shapes the whole homepage."
            }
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

      {currentStep === "structure" && (isTemplateSelectedMode || recommendation) ? (
        <div className="space-y-6">
          <StepHeader
            position={safeIndex}
            total={total}
            stepKey="structure"
            title={
              isTemplateSelectedMode
                ? "Your starting point"
                : "Here's the structure we recommend"
            }
            description={
              isTemplateSelectedMode && templateFromUrl
                ? "We'll shape your answers around this starting point. Switch to a different one only if you want to."
                : recommendation!.reason
            }
          />
          <div className="space-y-3">
            {SITE_ARCHETYPE_LIST.map((archetype) => {
              const isRecommended =
                !isTemplateSelectedMode &&
                recommendation !== null &&
                archetype.id === recommendation.recommendedId;
              const isTemplateChoice =
                isTemplateSelectedMode &&
                templateFromUrl === archetype.id &&
                chosenArchetype === null;
              const isSelected = selectedArchetype === archetype.id;
              return (
                <button
                  key={archetype.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => handleArchetypeSelect(archetype.id)}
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
                    {isTemplateChoice ? (
                      <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-primary">
                        Your starting point
                      </span>
                    ) : null}
                    {isSelected && chosenArchetype === archetype.id ? (
                      <span className="rounded-full bg-surface-muted px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
                        Your choice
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

      {isBranchStep(currentStep) ? (
        <div className="space-y-6">
          <StepHeader
            position={safeIndex}
            total={total}
            stepKey={currentStep}
            title={BRANCH_STEP_COPY[currentStep].title}
            description={BRANCH_STEP_COPY[currentStep].description}
          />
          <BranchStepPanel
            step={currentStep}
            archetypeId={selectedArchetype}
            state={branchState}
            onChange={patchBranchState}
          />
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
            {branchReview.map((row) => (
              <ReviewRow
                key={row.step}
                label={row.label}
                value={row.value}
                onEdit={() => jumpTo(row.step)}
              />
            ))}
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
              {getArchetypePageSummary(selectedArchetype).map((item) => (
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
              <span className="text-red-700">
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
