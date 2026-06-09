"use client";

import Link from "next/link";
import { useCallback, useState } from "react";

import { Button } from "@atlasfront/core/components/ui/button";
import type { PublishValidationIssue } from "@/platform/publishing";

export type EditorPublishControlProps = {
  siteId: string;
  siteSlug: string;
  isDirty: boolean;
  isSaving: boolean;
};

type PublishSuccessResponse = {
  status: "published";
  siteId: string;
  snapshotId: string;
  publishedAt: string;
  publishedByUserId: string;
  sourceDraftUpdatedAt: string | null;
  warnings: PublishValidationIssue[];
};

type PublishValidationFailedResponse = {
  status: "validation_failed";
  canPublish: false;
  issues: PublishValidationIssue[];
};

type PublishApiErrorResponse = {
  status: "error";
  code: string;
  message: string;
};

function buildPublishApiPath(siteId: string): string {
  return `/api/sites/${siteId}/publish`;
}

function buildPublicSitePath(siteSlug: string): string {
  return `/sites/${encodeURIComponent(siteSlug)}`;
}

function formatPublishedAt(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) {
    return iso;
  }
  return date.toLocaleString();
}

function formatIssueContext(issue: PublishValidationIssue): string {
  const parts: string[] = [];
  if (issue.pageId) {
    parts.push(`page ${issue.pageId}`);
  }
  if (issue.sectionId) {
    parts.push(`section ${issue.sectionId}`);
  }
  if (issue.fieldPath) {
    parts.push(issue.fieldPath);
  }
  return parts.length > 0 ? ` (${parts.join(" · ")})` : "";
}

/**
 * Persisted-editor publish control — calls saved-DB publish API only.
 * Gated by saveTarget in parent; not shown on /platform/editor.
 */
export function EditorPublishControl({
  siteId,
  siteSlug,
  isDirty,
  isSaving,
}: EditorPublishControlProps) {
  const [isPublishing, setIsPublishing] = useState(false);
  const [publishError, setPublishError] = useState<string | null>(null);
  const [validationIssues, setValidationIssues] = useState<
    PublishValidationIssue[]
  >([]);
  const [publishSuccess, setPublishSuccess] =
    useState<PublishSuccessResponse | null>(null);

  const previewPath = `/app/sites/${siteId}/published-preview`;
  const publicSitePath = buildPublicSitePath(siteSlug);
  const publishDisabled = isDirty || isSaving || isPublishing;
  const showValidationIssues = !isDirty && validationIssues.length > 0;
  const showPublishSuccess = !isDirty && publishSuccess !== null;

  const handlePublish = useCallback(async () => {
    if (publishDisabled) {
      return;
    }

    setIsPublishing(true);
    setPublishError(null);
    setValidationIssues([]);
    setPublishSuccess(null);

    try {
      const response = await fetch(buildPublishApiPath(siteId), {
        method: "POST",
      });

      let data:
        | PublishSuccessResponse
        | PublishValidationFailedResponse
        | PublishApiErrorResponse
        | null = null;

      try {
        data = (await response.json()) as
          | PublishSuccessResponse
          | PublishValidationFailedResponse
          | PublishApiErrorResponse;
      } catch {
        data = null;
      }

      if (response.status === 422 && data?.status === "validation_failed") {
        setValidationIssues(data.issues);
        return;
      }

      if (!response.ok || !data || data.status !== "published") {
        const message =
          data && data.status === "error" && data.message
            ? data.message
            : "Unable to publish snapshot. Please try again.";
        setPublishError(message);
        return;
      }

      setPublishSuccess(data);
    } catch {
      setPublishError("Unable to publish snapshot. Please try again.");
    } finally {
      setIsPublishing(false);
    }
  }, [publishDisabled, siteId]);

  const statusMessage = (() => {
    if (isPublishing) {
      return "Publishing snapshot…";
    }
    if (publishError) {
      return publishError;
    }
    if (isDirty) {
      return "Save your draft before publishing a snapshot.";
    }
    if (isSaving) {
      return "Wait for draft save to finish before publishing.";
    }
    if (showValidationIssues) {
      return "Publish blocked — fix the listed issues, save your draft, then try again.";
    }
    if (showPublishSuccess && publishSuccess) {
      const warningCount = publishSuccess.warnings.length;
      if (warningCount > 0) {
        return "Published snapshot created with warnings. View your private preview or Daymark public route below.";
      }
      return "Published snapshot created. View your private preview or Daymark public route below.";
    }
    return "Creates a new published snapshot from your saved drafts.";
  })();

  return (
    <div
      className="mb-4 space-y-2 rounded-md border border-border bg-background px-3 py-3"
      role="status"
      aria-live="polite"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs font-medium text-foreground">Publishing</p>
        <Button
          type="button"
          variant="outline"
          className="h-8 px-3 text-xs"
          disabled={publishDisabled}
          onClick={() => {
            void handlePublish();
          }}
        >
          {isPublishing ? "Publishing…" : "Publish snapshot"}
        </Button>
      </div>

      <p
        className={`text-[10px] ${
          publishError || showValidationIssues
            ? "text-destructive"
            : "text-muted-foreground"
        }`}
      >
        {statusMessage}
      </p>

      {showValidationIssues ? (
        <ul className="space-y-1 text-[10px] text-muted-foreground">
          {validationIssues.map((issue, index) => (
            <li key={`${issue.code}-${index}`}>
              <span className="font-medium text-foreground">
                {issue.severity === "blocker" ? "Blocker" : "Note"}:
              </span>{" "}
              {issue.message}
              {formatIssueContext(issue)}
            </li>
          ))}
        </ul>
      ) : null}

      {showPublishSuccess && publishSuccess ? (
        <div className="space-y-2 text-[10px] text-muted-foreground">
          <p>
            Last published:{" "}
            <span className="text-foreground">
              {formatPublishedAt(publishSuccess.publishedAt)}
            </span>
            {" · "}
            Snapshot{" "}
            <code className="text-foreground">{publishSuccess.snapshotId}</code>
          </p>
          {publishSuccess.warnings.length > 0 ? (
            <ul className="space-y-1">
              {publishSuccess.warnings.map((issue, index) => (
                <li key={`warn-${issue.code}-${index}`}>
                  <span className="font-medium text-foreground">Warning:</span>{" "}
                  {issue.message}
                  {formatIssueContext(issue)}
                </li>
              ))}
            </ul>
          ) : null}
          <p>
            <Link
              href={previewPath}
              className="font-medium text-primary hover:underline"
            >
              View private published preview
            </Link>
            {" · "}
            <Link
              href={publicSitePath}
              className="font-medium text-primary hover:underline"
            >
              View public site
            </Link>
          </p>
        </div>
      ) : null}
    </div>
  );
}
