/**
 * Builder-side metadata for future editor UI (Sprint 114).
 * Not a form engine — describes fields, labels, and control types only.
 */

export type BuilderFieldType =
  | "text"
  | "textarea"
  | "select"
  | "url"
  | "boolean"
  | "repeatable"
  | "group";

export type BuilderFieldOption = {
  label: string;
  value: string;
};

export type BuilderFieldDefinition = {
  /** Dot path into PageSectionSchema — e.g. `props.title`, `presentation.spacing`. */
  path: string;
  label: string;
  type: BuilderFieldType;
  /**
   * Documentary until a future editor validates — runtime truth is prop parsers.
   */
  required?: boolean;
  helpText?: string;
  options?: readonly BuilderFieldOption[];
  /** Nested fields for `repeatable` or `group` types. */
  fields?: readonly BuilderFieldDefinition[];
};

export type BuilderModuleMetadata = {
  /** Matches render registry `type` key. */
  type: string;
  /** Plain-language label for future layperson UI. */
  label: string;
  description: string;
  category: string;
  /** Editable content fields (usually under `props`). */
  propFields: readonly BuilderFieldDefinition[];
  /** Section-level controls (variant, presentation) — not inside `props`. */
  sectionFields?: readonly BuilderFieldDefinition[];
};
