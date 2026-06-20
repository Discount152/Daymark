-- CreateEnum
CREATE TYPE "EmailAuthTokenPurpose" AS ENUM ('SIGNUP_VERIFY', 'PASSWORD_SETUP', 'PASSWORD_RESET');

-- AlterTable
ALTER TABLE "User" ADD COLUMN "workspaceName" TEXT,
ADD COLUMN "roleIntent" TEXT,
ADD COLUMN "profileCompletedAt" TIMESTAMP(3);

-- CreateTable
CREATE TABLE "PasswordCredential" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "passwordHash" TEXT NOT NULL,
    "passwordChangedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "PasswordCredential_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "EmailAuthToken" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "purpose" "EmailAuthTokenPurpose" NOT NULL,
    "tokenHash" TEXT NOT NULL,
    "callbackUrl" TEXT NOT NULL DEFAULT '/app',
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "consumedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "EmailAuthToken_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "PasswordCredential_userId_key" ON "PasswordCredential"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "EmailAuthToken_tokenHash_key" ON "EmailAuthToken"("tokenHash");

-- CreateIndex
CREATE INDEX "EmailAuthToken_email_purpose_idx" ON "EmailAuthToken"("email", "purpose");

-- CreateIndex
CREATE INDEX "EmailAuthToken_expiresAt_idx" ON "EmailAuthToken"("expiresAt");

-- AddForeignKey
ALTER TABLE "PasswordCredential" ADD CONSTRAINT "PasswordCredential_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
