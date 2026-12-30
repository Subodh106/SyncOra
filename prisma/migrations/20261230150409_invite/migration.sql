-- CreateEnum
CREATE TYPE "InviteStatus" AS ENUM ('ACCEPTED', 'REJECTED', 'PENDING');

-- CreateEnum
CREATE TYPE "InvitationType" AS ENUM ('ORGANIZATION', 'WORKSPACE', 'PROJECT');

-- CreateTable
CREATE TABLE "invite" (
    "id" TEXT NOT NULL,
    "invitedBy" TEXT NOT NULL,
    "invitedTo" TEXT NOT NULL,
    "status" "InviteStatus" NOT NULL DEFAULT 'PENDING',
    "invitationType" "InvitationType" NOT NULL,

    CONSTRAINT "invite_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "invite" ADD CONSTRAINT "invite_invitedBy_fkey" FOREIGN KEY ("invitedBy") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "invite" ADD CONSTRAINT "invite_invitedTo_fkey" FOREIGN KEY ("invitedTo") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
