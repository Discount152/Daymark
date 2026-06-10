/** Serializable site row for the signed-in dashboard (server → client). */
export type DashboardSite = {
  id: string;
  name: string;
  description: string | null;
  status: string;
  slug: string;
  updatedAt: string;
  folderId: string | null;
};

export type DashboardFolder = {
  id: string;
  name: string;
};
