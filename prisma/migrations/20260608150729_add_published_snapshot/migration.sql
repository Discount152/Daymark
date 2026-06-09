-- AlterEnum
ALTER TYPE "SiteStatus" ADD VALUE 'PUBLISHED';

-- CreateTable
CREATE TABLE "PublishedSnapshot" (
    "id" TEXT NOT NULL,
    "siteId" TEXT NOT NULL,
    "siteSchema" JSONB NOT NULL,
    "pageSchemas" JSONB NOT NULL,
    "publishedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "publishedByUserId" TEXT NOT NULL,
    "sourceDraftUpdatedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "PublishedSnapshot_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "PublishedSnapshot_siteId_publishedAt_idx" ON "PublishedSnapshot"("siteId", "publishedAt");

-- CreateIndex
CREATE INDEX "PublishedSnapshot_publishedByUserId_idx" ON "PublishedSnapshot"("publishedByUserId");

-- AddForeignKey
ALTER TABLE "PublishedSnapshot" ADD CONSTRAINT "PublishedSnapshot_siteId_fkey" FOREIGN KEY ("siteId") REFERENCES "Site"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PublishedSnapshot" ADD CONSTRAINT "PublishedSnapshot_publishedByUserId_fkey" FOREIGN KEY ("publishedByUserId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
