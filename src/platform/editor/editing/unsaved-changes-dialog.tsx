"use client";

import { useEffect, useId } from "react";
import { Button } from "@atlasfront/core/components/ui/button";
import { useEditorDirtyNavigation } from "@/platform/editor/editing/editor-dirty-navigation-context";

export function UnsavedChangesDialog() {
  const {
    dialogOpen,
    navigationApi,
    handleStay,
    handleDiscard,
    handleSaveAndContinue,
  } = useEditorDirtyNavigation();
  const headingId = useId();
  const descriptionId = useId();
  useEffect(() => {
    if (!dialogOpen) {
      return;
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        handleStay();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [dialogOpen, handleStay]);

  if (!dialogOpen) {
    return null;
  }

  const isSaving = navigationApi?.isSaving ?? false;
  const saveError = navigationApi?.saveError ?? null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="presentation"
    >
      <button
        type="button"
        className="absolute inset-0 bg-foreground/40"
        aria-label="Close unsaved changes dialog"
        onClick={handleStay}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={headingId}
        aria-describedby={descriptionId}
        className="relative z-10 w-full max-w-md rounded-lg border border-border bg-background p-5 shadow-lg"
      >
        <h2
          id={headingId}
          className="text-base font-semibold text-foreground"
        >
          Unsaved draft changes
        </h2>
        <p
          id={descriptionId}
          className="mt-2 text-sm text-muted-foreground"
        >
          You have changes that have not been saved yet. Saving keeps this draft,
          but does not publish the site.
        </p>
        {saveError ? (
          <p className="mt-3 text-sm text-destructive" role="alert">
            {saveError}
          </p>
        ) : null}
        <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:justify-end">
          <Button
            type="button"
            variant="secondary"
            className="w-full sm:w-auto"
            disabled={isSaving}
            autoFocus
            onClick={handleStay}
          >
            Stay here
          </Button>
          <Button
            type="button"
            variant="outline"
            className="w-full sm:w-auto"
            disabled={isSaving}
            onClick={handleDiscard}
          >
            Discard changes
          </Button>
          <Button
            type="button"
            variant="primary"
            className="w-full sm:w-auto"
            disabled={isSaving}
            onClick={() => {
              void handleSaveAndContinue();
            }}
          >
            {isSaving ? "Saving…" : "Save draft and continue"}
          </Button>
        </div>
      </div>
    </div>
  );
}
