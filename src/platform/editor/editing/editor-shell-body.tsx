"use client";

import { EditorDraftWorkspace } from "@/platform/editor/editing/editor-draft-workspace";
import type { EditorDraftWorkspaceProps } from "@/platform/editor/editing/editor-draft-workspace";
import { EditorDirtyNavigationProvider } from "@/platform/editor/editing/editor-dirty-navigation-context";
import { UnsavedChangesDialog } from "@/platform/editor/editing/unsaved-changes-dialog";
import { EditorLayoutTree } from "@/platform/editor/layout-tree/editor-layout-tree";
import type { EditorLayoutTreeModel } from "@/platform/editor/layout-tree/editor-layout-tree-model";
import type { EditorSaveTarget } from "@/platform/editor/editor-shell-page-preview";

export type EditorShellBodyProps = {
  layoutTree: EditorLayoutTreeModel;
  draftWorkspaceKey: string;
  workspaceProps: EditorDraftWorkspaceProps;
  saveTarget?: EditorSaveTarget;
};

export function EditorShellBody({
  layoutTree,
  draftWorkspaceKey,
  workspaceProps,
  saveTarget,
}: EditorShellBodyProps) {
  return (
    <EditorDirtyNavigationProvider saveTarget={saveTarget}>
      <div className="flex flex-1 flex-col xl:flex-row">
        <aside
          className="w-full shrink-0 border-b border-border bg-surface-muted/20 xl:w-64 xl:border-b-0 xl:border-r 2xl:w-72"
          aria-label="Layout tree"
        >
          <div className="max-h-[50vh] overflow-y-auto p-4 xl:max-h-[70vh] xl:sticky xl:top-0">
            <EditorLayoutTree tree={layoutTree} />
          </div>
        </aside>

        <EditorDraftWorkspace key={draftWorkspaceKey} {...workspaceProps} />
        <UnsavedChangesDialog />
      </div>
    </EditorDirtyNavigationProvider>
  );
}
