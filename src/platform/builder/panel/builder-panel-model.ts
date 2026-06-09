/**
 * Read-only view model for a future builder panel (Sprint 120).
 * Derived from BuilderModuleMetadata — not editable state.
 */

export type BuilderPanelField = {
  path: string;
  label: string;
  controlType: string;
  /** Documentary until editor validates — parsers are runtime truth today. */
  required?: boolean;
  helpText?: string;
  options?: readonly { label: string; value: string }[];
  fields?: readonly BuilderPanelField[];
};

export type BuilderPanelGroup = {
  id: string;
  label: string;
  fields: readonly BuilderPanelField[];
};

export type BuilderPanelModel = {
  sectionType: string;
  moduleLabel: string;
  moduleDescription: string;
  category: string;
  groups: readonly BuilderPanelGroup[];
};

export type BuilderPanelModelMissing = {
  status: "missing-metadata";
  sectionId: string;
  sectionType: string;
  message: string;
};

export type BuilderPanelModelResolved =
  | { status: "ok"; sectionId: string; model: BuilderPanelModel }
  | BuilderPanelModelMissing;
