"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useRouter } from "next/navigation";
import type { EditorSaveTarget } from "@/platform/editor/editor-shell-page-preview";

export type PendingNavigation = {
  href: string;
} | null;

export type EditorNavigationApi = {
  isDirty: boolean;
  isSaving: boolean;
  saveError: string | null;
  saveDraft: () => Promise<boolean>;
  discardLocalEdits: () => void;
};

type EditorDirtyNavigationContextValue = {
  guardEnabled: boolean;
  shouldGuardNavigation: boolean;
  pendingNavigation: PendingNavigation;
  dialogOpen: boolean;
  navigationApi: EditorNavigationApi | null;
  requestNavigation: (href: string) => void;
  registerNavigationApi: (api: EditorNavigationApi) => void;
  closeDialog: () => void;
  handleStay: () => void;
  handleDiscard: () => void;
  handleSaveAndContinue: () => Promise<void>;
};

const EditorDirtyNavigationContext =
  createContext<EditorDirtyNavigationContextValue | null>(null);

export function useEditorDirtyNavigation(): EditorDirtyNavigationContextValue {
  const value = useContext(EditorDirtyNavigationContext);
  if (!value) {
    throw new Error(
      "useEditorDirtyNavigation must be used within EditorDirtyNavigationProvider",
    );
  }
  return value;
}

export function useOptionalEditorDirtyNavigation():
  | EditorDirtyNavigationContextValue
  | null {
  return useContext(EditorDirtyNavigationContext);
}

type EditorDirtyNavigationProviderProps = {
  saveTarget?: EditorSaveTarget;
  children: ReactNode;
};

export function EditorDirtyNavigationProvider({
  saveTarget,
  children,
}: EditorDirtyNavigationProviderProps) {
  const router = useRouter();
  const [navigationApi, setNavigationApi] = useState<EditorNavigationApi | null>(
    null,
  );
  const [pendingNavigation, setPendingNavigation] =
    useState<PendingNavigation>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  const guardEnabled = Boolean(saveTarget);
  const shouldGuardNavigation = Boolean(
    guardEnabled &&
      navigationApi?.isDirty &&
      !navigationApi?.isSaving,
  );

  const registerNavigationApi = useCallback((api: EditorNavigationApi) => {
    setNavigationApi(api);
  }, []);

  const closeDialog = useCallback(() => {
    setDialogOpen(false);
    setPendingNavigation(null);
  }, []);

  const requestNavigation = useCallback(
    (href: string) => {
      if (!guardEnabled || !navigationApi?.isDirty || navigationApi.isSaving) {
        return;
      }
      setPendingNavigation({ href });
      setDialogOpen(true);
    },
    [guardEnabled, navigationApi],
  );

  const handleStay = useCallback(() => {
    closeDialog();
  }, [closeDialog]);

  const handleDiscard = useCallback(() => {
    if (!pendingNavigation || !navigationApi) {
      return;
    }
    const { href } = pendingNavigation;
    navigationApi.discardLocalEdits();
    closeDialog();
    router.push(href);
  }, [closeDialog, navigationApi, pendingNavigation, router]);

  const handleSaveAndContinue = useCallback(async () => {
    if (!pendingNavigation || !navigationApi) {
      return;
    }
    const { href } = pendingNavigation;
    const saved = await navigationApi.saveDraft();
    if (!saved) {
      return;
    }
    closeDialog();
    router.push(href);
  }, [closeDialog, navigationApi, pendingNavigation, router]);

  const value = useMemo(
    (): EditorDirtyNavigationContextValue => ({
      guardEnabled,
      shouldGuardNavigation,
      pendingNavigation,
      dialogOpen,
      navigationApi,
      requestNavigation,
      registerNavigationApi,
      closeDialog,
      handleStay,
      handleDiscard,
      handleSaveAndContinue,
    }),
    [
      closeDialog,
      dialogOpen,
      guardEnabled,
      handleDiscard,
      handleSaveAndContinue,
      handleStay,
      navigationApi,
      pendingNavigation,
      registerNavigationApi,
      requestNavigation,
      shouldGuardNavigation,
    ],
  );

  return (
    <EditorDirtyNavigationContext.Provider value={value}>
      {children}
    </EditorDirtyNavigationContext.Provider>
  );
}
