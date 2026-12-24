/*
  Warnings:

  - A unique constraint covering the columns `[activeProjectMemberShipId]` on the table `activeUserContext` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE "activeUserContext" ADD COLUMN     "activeOrganizationMemberShipId" TEXT,
ADD COLUMN     "activeProjectMemberShipId" TEXT,
ADD COLUMN     "activeWorkspaceMemberShipId" TEXT;

-- CreateIndex
CREATE UNIQUE INDEX "activeUserContext_activeProjectMemberShipId_key" ON "activeUserContext"("activeProjectMemberShipId");

-- AddForeignKey
ALTER TABLE "activeUserContext" ADD CONSTRAINT "activeUserContext_activeWorkspaceId_fkey" FOREIGN KEY ("activeWorkspaceId") REFERENCES "workspace"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "activeUserContext" ADD CONSTRAINT "activeUserContext_activeOrganizationMemberShipId_fkey" FOREIGN KEY ("activeOrganizationMemberShipId") REFERENCES "organizationMember"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "activeUserContext" ADD CONSTRAINT "activeUserContext_activeWorkspaceMemberShipId_fkey" FOREIGN KEY ("activeWorkspaceMemberShipId") REFERENCES "workspaceMember"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "activeUserContext" ADD CONSTRAINT "activeUserContext_activeProjectMemberShipId_fkey" FOREIGN KEY ("activeProjectMemberShipId") REFERENCES "projectMember"("id") ON DELETE SET NULL ON UPDATE CASCADE;
