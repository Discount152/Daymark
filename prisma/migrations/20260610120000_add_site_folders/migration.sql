-- CreateTable
CREATE TABLE "SiteFolder" (
    "id" TEXT NOT NULL,
    "ownerUserId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "SiteFolder_pkey" PRIMARY KEY ("id")
);

-- AlterTable
ALTER TABLE "Site" ADD COLUMN "folderId" TEXT;

-- CreateIndex
CREATE INDEX "SiteFolder_ownerUserId_idx" ON "SiteFolder"("ownerUserId");

-- CreateIndex
CREATE UNIQUE INDEX "SiteFolder_ownerUserId_name_key" ON "SiteFolder"("ownerUserId", "name");

-- CreateIndex
CREATE INDEX "Site_folderId_idx" ON "Site"("folderId");

-- AddForeignKey
ALTER TABLE "Site" ADD CONSTRAINT "Site_folderId_fkey" FOREIGN KEY ("folderId") REFERENCES "SiteFolder"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SiteFolder" ADD CONSTRAINT "SiteFolder_ownerUserId_fkey" FOREIGN KEY ("ownerUserId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
