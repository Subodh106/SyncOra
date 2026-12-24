/*
  Warnings:

  - You are about to drop the column `activeOrganizationId` on the `activeUserContext` table. All the data in the column will be lost.
  - You are about to drop the column `activeProjectId` on the `activeUserContext` table. All the data in the column will be lost.
  - You are about to drop the column `activeWorkspaceId` on the `activeUserContext` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "activeUserContext" DROP CONSTRAINT "activeUserContext_activeOrganizationId_fkey";

-- DropForeignKey
ALTER TABLE "activeUserContext" DROP CONSTRAINT "activeUserContext_activeProjectId_fkey";

-- DropForeignKey
ALTER TABLE "activeUserContext" DROP CONSTRAINT "activeUserContext_activeWorkspaceId_fkey";

-- DropIndex
DROP INDEX "activeUserContext_activeOrganizationId_key";

-- DropIndex
DROP INDEX "activeUserContext_activeProjectId_key";

-- AlterTable
ALTER TABLE "activeUserContext" DROP COLUMN "activeOrganizationId",
DROP COLUMN "activeProjectId",
DROP COLUMN "activeWorkspaceId";
