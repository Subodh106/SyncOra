/*
  Warnings:

  - You are about to drop the `User` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "organization" DROP CONSTRAINT "organization_createdBy_fkey";

-- DropForeignKey
ALTER TABLE "organizationMember" DROP CONSTRAINT "organizationMember_userId_fkey";

-- DropForeignKey
ALTER TABLE "projectMember" DROP CONSTRAINT "projectMember_userId_fkey";

-- DropForeignKey
ALTER TABLE "workspaceMember" DROP CONSTRAINT "workspaceMember_userId_fkey";

-- DropTable
DROP TABLE "User";

-- CreateTable
CREATE TABLE "activeUserContext" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "activeOrganizationId" TEXT,
    "activeWorkspaceId" TEXT,
    "activeProjectId" TEXT,

    CONSTRAINT "activeUserContext_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "activeUserContext_userId_key" ON "activeUserContext"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "activeUserContext_activeOrganizationId_key" ON "activeUserContext"("activeOrganizationId");

-- CreateIndex
CREATE UNIQUE INDEX "activeUserContext_activeProjectId_key" ON "activeUserContext"("activeProjectId");

-- AddForeignKey
ALTER TABLE "organization" ADD CONSTRAINT "organization_createdBy_fkey" FOREIGN KEY ("createdBy") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "organizationMember" ADD CONSTRAINT "organizationMember_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "workspaceMember" ADD CONSTRAINT "workspaceMember_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "projectMember" ADD CONSTRAINT "projectMember_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "activeUserContext" ADD CONSTRAINT "activeUserContext_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "activeUserContext" ADD CONSTRAINT "activeUserContext_activeOrganizationId_fkey" FOREIGN KEY ("activeOrganizationId") REFERENCES "organization"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "activeUserContext" ADD CONSTRAINT "activeUserContext_activeProjectId_fkey" FOREIGN KEY ("activeProjectId") REFERENCES "Project"("id") ON DELETE SET NULL ON UPDATE CASCADE;
