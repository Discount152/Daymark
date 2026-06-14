"use client";

import { useCallback, useEffect, useState } from "react";
import { useEditorDirtyNavigation } from "@/platform/editor/editing/editor-dirty-navigation-context";
import { Button } from "@atlasfront/core/components/ui/button";
import { EditableHeroSectionPanel } from "@/platform/builder/editable-panel/editable-hero-section-panel";
import { EditableMarketingCtaSectionPanel } from "@/platform/builder/editable-panel/editable-marketing-cta-section-panel";
import { EditablePageHeroSectionPanel } from "@/platform/builder/editable-panel/editable-page-hero-section-panel";
import {
  EDITABLE_DRAFT_RESET_NOTICE,
  EDITABLE_HERO_PANEL_NOTICE,
  EDITABLE_MARKETING_CTA_PANEL_NOTICE,
  EDITABLE_NON_EDITABLE_SECTION_NOTICE,
  EDITABLE_PAGE_HERO_PANEL_NOTICE,
  EDITABLE_PREVIEW_CHROME_DESCRIPTION,
  PERSISTED_EDITABLE_DRAFT_RESET_NOTICE,
  PERSISTED_EDITABLE_HERO_PANEL_NOTICE,
  PERSISTED_EDITABLE_MARKETING_CTA_PANEL_NOTICE,
  PERSISTED_EDITABLE_PAGE_HERO_PANEL_NOTICE,
} from "@/platform/builder/editable-panel/editable-panel-copy";
import { BuilderPanelModelSummary } from "@/platform/builder/panel/builder-panel-model-summary";
import { getBuilderPanelModelsForPage } from "@/platform/builder/panel/get-builder-panel-model";
import type { EditableTextPropPath } from "@/platform/editor/editing/update-section-prop-path";
import { updateSectionPropPath } from "@/platform/editor/editing/update-section-prop-path";
import {
  readMarketingCtaLayout,
  updateMarketingCtaSectionLayout,
  updateMarketingCtaSectionProp,
  type MarketingCtaLayout,
  type MarketingCtaPropPath,
} from "@/platform/editor/editing/update-marketing-cta-section";
import { EditorPublishControl } from "@/platform/editor/editing/editor-publish-control";
import { EditorSitePreviewControl } from "@/platform/editor/editing/editor-site-preview-control";
import type { EditorSaveTarget } from "@/platform/editor/editor-shell-page-preview";
import type { EditorSectionSelectionResult } from "@/platform/editor/section-selection/editor-section-selection";
import { SchemaPageRenderer } from "@/platform/rendering/schema-page-renderer";
import { SchemaPreviewShell } from "@/platform/rendering/schema-preview-shell";
import type { PageSchema } from "@/platform/schema/page-schema";
import type { SiteSchema } from "@/platform/schema/site-schema";

export type EditorDraftWorkspaceProps = {
  site: SiteSchema;
  initialPage: PageSchema;
  selectedPageId: string;
  invalidPageMessage?: string;
  missingDraftMessage?: string;
  loadedFromDatabase?: boolean;
  saveTarget?: EditorSaveTarget;
  editorBasePath?: string;
  sectionSelection: EditorSectionSelectionResult;
  selectedSectionId: string | null;
};

const DEFAULT_EDITOR_BASE_PATH = "/platform/editor";

const EDITABLE_SECTION_TYPES = [
  "hero",
  "page-hero",
  "marketing-cta",
] as const;
type EditableSectionType = (typeof EDITABLE_SECTION_TYPES)[number];

const READ_ONLY_PREVIEW_CHROME_DESCRIPTION =
  "Read-only render from static site seed. Switch pages in the left layout tree — not here. Same registry path as a future published site; not generated routes or saved drafts.";

const PERSISTED_PREVIEW_CHROME_DESCRIPTION =
  "Loaded from your saved draft. Switch pages in the left layout tree. Use Save draft to persist hero, page intro, and call-to-action edits.";

const PERSISTED_PREVIEW_CHROME_DESCRIPTION_UNSAVED =
  "Loaded from your saved draft. Unsaved local edits — use Save draft before leaving this page.";

type DraftValidationWarning = {
  code: string;
  message: string;
  path?: string;
};

type SavePageDraftSuccess = {
  status: "saved";
  pageId: string;
  lastSavedAt: string;
  updatedByUserId: string;
  warnings?: DraftValidationWarning[];
};

type SavePageDraftError = {
  status: "error";
  code: string;
  message: string;
};

function isEditableSectionType(
  sectionType: string,
): sectionType is EditableSectionType {
  return EDITABLE_SECTION_TYPES.includes(sectionType as EditableSectionType);
}

function clonePage(page: PageSchema): PageSchema {
  return structuredClone(page);
}

function readTextProp(props: Record<string, unknown>, key: string): string {
  const value = props[key];
  return typeof value === "string" ? value : "";
}

function editablePanelNotice(
  sectionType: EditableSectionType,
  saveTarget?: EditorSaveTarget,
): string {
  if (saveTarget) {
    if (sectionType === "marketing-cta") {
      return PERSISTED_EDITABLE_MARKETING_CTA_PANEL_NOTICE;
    }
    if (sectionType === "page-hero") {
      return PERSISTED_EDITABLE_PAGE_HERO_PANEL_NOTICE;
    }
    return PERSISTED_EDITABLE_HERO_PANEL_NOTICE;
  }
  if (sectionType === "marketing-cta") {
    return EDITABLE_MARKETING_CTA_PANEL_NOTICE;
  }
  if (sectionType === "page-hero") {
    return EDITABLE_PAGE_HERO_PANEL_NOTICE;
  }
  return EDITABLE_HERO_PANEL_NOTICE;
}

function formatSavedAt(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) {
    return iso;
  }
  return date.toLocaleString();
}

function buildSaveApiPath(saveTarget: EditorSaveTarget): string {
  return `/api/sites/${saveTarget.siteId}/pages/${saveTarget.pageId}/draft`;
}

export function EditorDraftWorkspace({
  site,
  initialPage,
  selectedPageId,
  invalidPageMessage,
  missingDraftMessage,
  loadedFromDatabase,
  saveTarget,
  editorBasePath = DEFAULT_EDITOR_BASE_PATH,
  sectionSelection,
  selectedSectionId,
}: EditorDraftWorkspaceProps) {
  const [draftPage, setDraftPage] = useState(() => clonePage(initialPage));
  const [lastSavedDraftPage, setLastSavedDraftPage] = useState(() =>
    clonePage(initialPage),
  );
  const [lastSavedAt, setLastSavedAt] = useState<string | null>(
    saveTarget?.lastSavedAt ?? null,
  );
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [saveWarnings, setSaveWarnings] = useState<DraftValidationWarning[]>([]);

  const isDirty =
    JSON.stringify(draftPage) !== JSON.stringify(lastSavedDraftPage);

  const isEditableSectionSelected =
    sectionSelection.status === "selected" &&
    isEditableSectionType(sectionSelection.sectionType) &&
    selectedSectionId !== null;

  const baseChromeDescription = loadedFromDatabase
    ? saveTarget
      ? isDirty
        ? PERSISTED_PREVIEW_CHROME_DESCRIPTION_UNSAVED
        : PERSISTED_PREVIEW_CHROME_DESCRIPTION
      : "Loaded from your saved draft. Switch pages in the left layout tree. No saveable draft for this page."
    : READ_ONLY_PREVIEW_CHROME_DESCRIPTION;

  const previewChromeDescription = isEditableSectionSelected
    ? `${EDITABLE_PREVIEW_CHROME_DESCRIPTION} ${
        saveTarget
          ? PERSISTED_EDITABLE_DRAFT_RESET_NOTICE
          : EDITABLE_DRAFT_RESET_NOTICE
      }`
    : baseChromeDescription;

  const panels = getBuilderPanelModelsForPage(draftPage, { sectionOrder: "layout" });

  const updateTextProp = useCallback(
    (propPath: EditableTextPropPath, value: string) => {
      if (!selectedSectionId) {
        return;
      }
      setDraftPage((current) =>
        updateSectionPropPath(current, selectedSectionId, propPath, value),
      );
      setSaveError(null);
      setSaveWarnings([]);
    },
    [selectedSectionId],
  );

  const updateMarketingCtaProp = useCallback(
    (propPath: MarketingCtaPropPath, value: string) => {
      if (!selectedSectionId) {
        return;
      }
      setDraftPage((current) =>
        updateMarketingCtaSectionProp(current, selectedSectionId, propPath, value),
      );
      setSaveError(null);
      setSaveWarnings([]);
    },
    [selectedSectionId],
  );

  const updateMarketingCtaLayout = useCallback(
    (layout: MarketingCtaLayout) => {
      if (!selectedSectionId) {
        return;
      }
      setDraftPage((current) =>
        updateMarketingCtaSectionLayout(current, selectedSectionId, layout),
      );
      setSaveError(null);
      setSaveWarnings([]);
    },
    [selectedSectionId],
  );

  const saveDraft = useCallback(async (): Promise<boolean> => {
    if (!saveTarget || isSaving || !isDirty) {
      return false;
    }

    setIsSaving(true);
    setSaveError(null);

    try {
      const response = await fetch(buildSaveApiPath(saveTarget), {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pageSchema: draftPage,
          clientLastKnownSavedAt: lastSavedAt ?? undefined,
        }),
      });

      let data: SavePageDraftSuccess | SavePageDraftError | null = null;
      try {
        data = (await response.json()) as
          | SavePageDraftSuccess
          | SavePageDraftError;
      } catch {
        data = null;
      }

      if (!response.ok || !data || data.status !== "saved") {
        const message =
          data && data.status === "error" && data.message
            ? data.message
            : "Save failed — local edits kept.";
        setSaveError(message);
        return false;
      }

      setLastSavedDraftPage(clonePage(draftPage));
      setLastSavedAt(data.lastSavedAt);
      setSaveWarnings(data.warnings ?? []);
      setSaveError(null);
      return true;
    } catch {
      setSaveError("Save failed — local edits kept.");
      return false;
    } finally {
      setIsSaving(false);
    }
  }, [draftPage, isDirty, isSaving, lastSavedAt, saveTarget]);

  const handleSaveDraft = useCallback(() => {
    void saveDraft();
  }, [saveDraft]);

  const discardLocalEdits = useCallback(() => {
    setDraftPage(clonePage(lastSavedDraftPage));
    setSaveError(null);
    setSaveWarnings([]);
  }, [lastSavedDraftPage]);

  const { registerNavigationApi } = useEditorDirtyNavigation();

  useEffect(() => {
    registerNavigationApi({
      isDirty,
      isSaving,
      saveError,
      saveDraft,
      discardLocalEdits,
    });
  }, [
    discardLocalEdits,
    isDirty,
    isSaving,
    registerNavigationApi,
    saveDraft,
    saveError,
  ]);

  const selectedEditableSection =
    isEditableSectionSelected && selectedSectionId
      ? draftPage.sections.find(
          (section) =>
            section.id === selectedSectionId &&
            isEditableSectionType(section.type),
        )
      : undefined;

  const selectedEditableSectionType =
    sectionSelection.status === "selected" &&
    isEditableSectionType(sectionSelection.sectionType)
      ? sectionSelection.sectionType
      : null;

  return (
    <>
      <div className="min-w-0 flex-1 border-b border-border xl:border-b-0 xl:border-r">
        <SchemaPreviewShell
          site={site}
          selectedPage={draftPage}
          selectedPageId={selectedPageId}
          invalidPageMessage={invalidPageMessage ?? missingDraftMessage}
          pageNavBasePath={editorBasePath}
          showPageNav={false}
          chromeLabel="Editor preview"
          chromeDescription={previewChromeDescription}
        >
          {missingDraftMessage ? (
            <p
              className="rounded-md border border-dashed border-border bg-surface-muted/40 px-4 py-6 text-sm text-muted-foreground"
              role="status"
            >
              {missingDraftMessage}
            </p>
          ) : (
            <SchemaPageRenderer
              page={draftPage}
              selectedSectionId={selectedSectionId}
            />
          )}
        </SchemaPreviewShell>
      </div>

      <aside
        className="w-full shrink-0 bg-surface-muted/30 lg:w-[min(100%,22rem)] xl:w-80"
        aria-label="Builder panel area"
      >
        <div className="sticky top-0 max-h-[70vh] overflow-y-auto p-4">
          {saveTarget ? (
            <>
              <EditorDraftSaveControls
                isDirty={isDirty}
                isSaving={isSaving}
                saveError={saveError}
                lastSavedAt={lastSavedAt}
                saveWarnings={saveWarnings}
                onSave={handleSaveDraft}
              />
              {saveTarget.siteSlug ? (
                <EditorSitePreviewControl siteSlug={saveTarget.siteSlug} />
              ) : null}
              <EditorPublishControl
                siteId={saveTarget.siteId}
                siteSlug={saveTarget.siteSlug}
                isDirty={isDirty}
                isSaving={isSaving}
              />
            </>
          ) : null}

          <EditorDraftSelectedSectionContext
            sectionSelection={sectionSelection}
            saveTarget={saveTarget}
          />

          <section
            className="space-y-4"
            aria-labelledby="editor-draft-panel-heading"
          >
            <header className="space-y-1">
              <h3
                id="editor-draft-panel-heading"
                className="text-sm font-semibold text-foreground"
              >
                Builder panel area
              </h3>
              <p className="text-xs text-muted-foreground">
                {isEditableSectionSelected
                  ? saveTarget
                    ? "Selected editable section uses input controls; use Save draft to persist changes."
                    : "Selected editable section uses input controls; other sections remain read-only summaries in layout order."
                  : saveTarget
                    ? "Read-only builder panel models in layout order. Editable sections: hero, page intro, call to action."
                    : "Read-only builder panel models in layout zone → container → section order. No save, drag-and-drop, or persistence."}
              </p>
            </header>

            <div className="space-y-3">
              {panels.map((resolved) => {
                const sectionId = resolved.sectionId;
                const isSelectedEditableSlot =
                  isEditableSectionSelected &&
                  selectedSectionId === sectionId &&
                  selectedEditableSection &&
                  selectedEditableSectionType;

                if (isSelectedEditableSlot && selectedEditableSectionType === "hero") {
                  return (
                    <EditableHeroSectionPanel
                      key={sectionId}
                      sectionId={sectionId}
                      eyebrow={readTextProp(selectedEditableSection.props, "eyebrow")}
                      title={readTextProp(selectedEditableSection.props, "title")}
                      description={readTextProp(
                        selectedEditableSection.props,
                        "description",
                      )}
                      onEyebrowChange={(value) =>
                        updateTextProp("props.eyebrow", value)
                      }
                      onTitleChange={(value) => updateTextProp("props.title", value)}
                      onDescriptionChange={(value) =>
                        updateTextProp("props.description", value)
                      }
                    />
                  );
                }

                if (
                  isSelectedEditableSlot &&
                  selectedEditableSectionType === "page-hero"
                ) {
                  return (
                    <EditablePageHeroSectionPanel
                      key={sectionId}
                      sectionId={sectionId}
                      eyebrow={readTextProp(selectedEditableSection.props, "eyebrow")}
                      title={readTextProp(selectedEditableSection.props, "title")}
                      description={readTextProp(
                        selectedEditableSection.props,
                        "description",
                      )}
                      onEyebrowChange={(value) =>
                        updateTextProp("props.eyebrow", value)
                      }
                      onTitleChange={(value) => updateTextProp("props.title", value)}
                      onDescriptionChange={(value) =>
                        updateTextProp("props.description", value)
                      }
                    />
                  );
                }

                if (
                  isSelectedEditableSlot &&
                  selectedEditableSectionType === "marketing-cta"
                ) {
                  return (
                    <EditableMarketingCtaSectionPanel
                      key={sectionId}
                      sectionId={sectionId}
                      title={readTextProp(selectedEditableSection.props, "title")}
                      body={readTextProp(selectedEditableSection.props, "body")}
                      ctaLabel={readTextProp(
                        selectedEditableSection.props,
                        "ctaLabel",
                      )}
                      ctaHref={readTextProp(selectedEditableSection.props, "ctaHref")}
                      secondaryCtaLabel={readTextProp(
                        selectedEditableSection.props,
                        "secondaryCtaLabel",
                      )}
                      secondaryCtaHref={readTextProp(
                        selectedEditableSection.props,
                        "secondaryCtaHref",
                      )}
                      layout={readMarketingCtaLayout(selectedEditableSection)}
                      onTitleChange={(value) =>
                        updateMarketingCtaProp("props.title", value)
                      }
                      onBodyChange={(value) =>
                        updateMarketingCtaProp("props.body", value)
                      }
                      onCtaLabelChange={(value) =>
                        updateMarketingCtaProp("props.ctaLabel", value)
                      }
                      onCtaHrefChange={(value) =>
                        updateMarketingCtaProp("props.ctaHref", value)
                      }
                      onSecondaryCtaLabelChange={(value) =>
                        updateMarketingCtaProp("props.secondaryCtaLabel", value)
                      }
                      onSecondaryCtaHrefChange={(value) =>
                        updateMarketingCtaProp("props.secondaryCtaHref", value)
                      }
                      onLayoutChange={updateMarketingCtaLayout}
                    />
                  );
                }

                return (
                  <BuilderPanelModelSummary
                    key={
                      resolved.status === "ok"
                        ? resolved.sectionId
                        : `missing-${resolved.sectionId}`
                    }
                    resolved={resolved}
                    isSelected={
                      selectedSectionId !== null &&
                      resolved.sectionId === selectedSectionId
                    }
                  />
                );
              })}
            </div>
          </section>
        </div>
      </aside>
    </>
  );
}

type EditorDraftSaveControlsProps = {
  isDirty: boolean;
  isSaving: boolean;
  saveError: string | null;
  lastSavedAt: string | null;
  saveWarnings: DraftValidationWarning[];
  onSave: () => void;
};

function EditorDraftSaveControls({
  isDirty,
  isSaving,
  saveError,
  lastSavedAt,
  saveWarnings,
  onSave,
}: EditorDraftSaveControlsProps) {
  const statusMessage = (() => {
    if (isSaving) {
      return "Saving…";
    }
    if (saveError) {
      return saveError;
    }
    if (isDirty) {
      return "Unsaved changes";
    }
    if (lastSavedAt) {
      return `Draft saved · Saved at ${formatSavedAt(lastSavedAt)}`;
    }
    return "Draft saved";
  })();

  return (
    <div
      className="mb-4 space-y-2 rounded-md border border-border bg-background px-3 py-3"
      role="status"
      aria-live="polite"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs font-medium text-foreground">Draft save</p>
        <Button
          type="button"
          variant="primary"
          className="h-8 px-3 text-xs"
          disabled={!isDirty || isSaving}
          onClick={onSave}
        >
          {isSaving ? "Saving…" : "Save draft"}
        </Button>
      </div>
      <p
        className={`text-[10px] ${
          saveError ? "text-destructive" : "text-muted-foreground"
        }`}
      >
        {statusMessage}
      </p>
      {saveWarnings.length > 0 ? (
        <p className="text-[10px] text-muted-foreground">
          Saved with warnings · {saveWarnings.length}{" "}
          {saveWarnings.length === 1 ? "warning" : "warnings"}
        </p>
      ) : null}
    </div>
  );
}

type EditorDraftSelectedSectionContextProps = {
  sectionSelection: EditorSectionSelectionResult;
  saveTarget?: EditorSaveTarget;
};

function EditorDraftSelectedSectionContext({
  sectionSelection,
  saveTarget,
}: EditorDraftSelectedSectionContextProps) {
  if (sectionSelection.status === "none") {
    return (
      <p
        className="mb-4 rounded-md border border-dashed border-border bg-surface-muted/40 px-3 py-2 text-[10px] text-muted-foreground"
        role="status"
      >
        No section selected. Use layout tree section links with{" "}
        <code className="text-foreground">?section=</code>.
      </p>
    );
  }

  if (sectionSelection.status === "invalid") {
    return (
      <p
        className="mb-4 rounded-md border border-primary/30 bg-primary/5 px-3 py-2 text-[10px] text-foreground"
        role="status"
      >
        {sectionSelection.message}
      </p>
    );
  }

  const editNotice = isEditableSectionType(sectionSelection.sectionType)
    ? editablePanelNotice(sectionSelection.sectionType, saveTarget)
    : EDITABLE_NON_EDITABLE_SECTION_NOTICE;

  const placement =
    sectionSelection.zoneId && sectionSelection.containerId
      ? `${sectionSelection.zoneId} → ${sectionSelection.containerId}`
      : "not referenced in layout tree";

  return (
    <div
      className="mb-4 rounded-md border border-primary/40 bg-primary/5 px-3 py-2"
      role="status"
      aria-live="polite"
    >
      <p className="text-[10px] font-medium uppercase tracking-wide text-primary">
        Selected section
      </p>
      <p className="mt-1 text-xs text-foreground">
        {sectionSelection.label}{" "}
        <span className="font-mono text-muted-foreground">
          ({sectionSelection.sectionType})
        </span>
      </p>
      <p className="mt-0.5 font-mono text-[10px] text-muted-foreground">
        id: {sectionSelection.sectionId} · layout: {placement}
        {sectionSelection.metadataStatus === "missing-metadata"
          ? " · no builder metadata"
          : null}
      </p>
      <p className="mt-2 text-[10px] text-muted-foreground">{editNotice}</p>
    </div>
  );
}
