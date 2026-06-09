/** Read-only editor layout tree — no mutation, selection state, or DnD. */

export type EditorLayoutTreeAuditSummary = {
  structureIssueCount: number;
  placementIssueCount: number;
  responsiveIssueCount: number;
  isHealthy: boolean;
};

export type EditorLayoutTreeSectionNode = {
  id: string;
  type: string;
  label: string;
  metadataStatus: "ok" | "missing-metadata";
  warningCount: number;
  href: string;
  isSelected: boolean;
};

export type EditorLayoutTreeContainerNode = {
  id: string;
  type: string;
  label: string | null;
  sections: readonly EditorLayoutTreeSectionNode[];
  warningCount: number;
};

export type EditorLayoutTreeZoneNode = {
  id: string;
  type: string;
  label: string | null;
  containers: readonly EditorLayoutTreeContainerNode[];
  warningCount: number;
};

export type EditorLayoutTreePageLink = {
  id: string;
  title: string;
  slug: string;
  isSelected: boolean;
  href: string;
};

export type EditorLayoutTreeModel = {
  siteId: string;
  siteName: string;
  pages: readonly EditorLayoutTreePageLink[];
  selectedPageId: string;
  selectedPageTitle: string;
  pageAudit: EditorLayoutTreeAuditSummary;
  zones: readonly EditorLayoutTreeZoneNode[];
};
